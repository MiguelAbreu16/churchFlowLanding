import { useState } from "react";
import { useMutation } from "@apollo/client";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Link,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import {
  ATTACH_PAYPAL,
  REGISTER_CHURCH,
  REQUEST_TRIAL_ACCESS,
} from "../../graphql/operations";
import { CURRENT_TERMS_VERSION } from "../../constants/legal";
import { usePayPalPublicClient } from "../../hooks/usePayPalPublicClient";
import TermsContent from "../legal/TermsContent";

const EMPTY = {
  churchName: "",
  adminName: "",
  email: "",
  password: "",
  acceptTerms: false,
};

function resolvePlanId(catalog, planId, billingCycle) {
  const row = (catalog || []).find(
    (item) => item.landingId === planId || item.planCode === planId,
  );
  const id =
    billingCycle === "annual"
      ? row?.paypalPlanIdAnnual
      : row?.paypalPlanIdMonthly;
  if (!id || /_ID$/i.test(id) || String(id).includes("PLACEHOLDER")) return "";
  return id;
}

export default function HomeStartDialog({
  open,
  mode,
  planId,
  planLabel,
  catalog,
  onClose,
}) {
  const navigate = useNavigate();
  const paypal = usePayPalPublicClient();
  const [form, setForm] = useState(EMPTY);
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [error, setError] = useState("");
  const [termsOpen, setTermsOpen] = useState(false);
  const [session, setSession] = useState(null);
  const [trialSent, setTrialSent] = useState(false);

  const paypalPlanId = resolvePlanId(catalog, planId, billingCycle);

  const resetAndClose = () => {
    setForm(EMPTY);
    setError("");
    setSession(null);
    setTrialSent(false);
    setBillingCycle("monthly");
    onClose();
  };

  const [registerChurch, { loading: registering }] = useMutation(REGISTER_CHURCH);
  const [requestTrial, { loading: requesting }] = useMutation(REQUEST_TRIAL_ACCESS);
  const [attachPayPal, { loading: attaching }] = useMutation(ATTACH_PAYPAL);

  const validate = () => {
    if (!form.churchName.trim()) return "Escribe el nombre de tu iglesia.";
    if (!form.adminName.trim()) return "Escribe tu nombre.";
    if (!/\S+@\S+\.\S+/.test(form.email.trim())) return "Escribe un correo válido.";
    if (form.password.length < 8) return "La contraseña necesita al menos 8 caracteres.";
    if (!form.acceptTerms) return "Acepta los términos para continuar.";
    return "";
  };

  const ensureAccount = async () => {
    if (session) return session;
    const problem = validate();
    if (problem) {
      setError(problem);
      return null;
    }
    setError("");
    const { data } = await registerChurch({
      variables: {
        name: form.churchName.trim(),
        adminName: form.adminName.trim(),
        email: form.email.trim(),
        password: form.password,
        plan: planId || "pro",
        billingCycle,
        acceptTerms: true,
        termsVersion: CURRENT_TERMS_VERSION,
      },
    });
    const payload = data.registerChurch;
    sessionStorage.setItem("cf_token", payload.token);
    if (payload.exchangeCode) {
      sessionStorage.setItem("cf_exchange", payload.exchangeCode);
    }
    const next = {
      token: payload.token,
      exchangeCode: payload.exchangeCode,
      churchId: payload.user.churchId,
    };
    setSession(next);
    return next;
  };

  const goSuccess = (created, trial) => {
    const code = created?.exchangeCode || sessionStorage.getItem("cf_exchange");
    const qs = new URLSearchParams({ plan: planId || "pro" });
    if (code) qs.set("code", code);
    if (trial) qs.set("trial", "1");
    resetAndClose();
    navigate(`/success?${qs.toString()}`);
  };

  const handleTrial = async () => {
    try {
      const created = await ensureAccount();
      if (!created) return;
      await requestTrial({ variables: { message: "" } });
      setTrialSent(true);
      goSuccess(created, true);
    } catch (err) {
      const message = err?.message || "No se pudo enviar la solicitud.";
      if (message.includes("pendiente") || message.includes("prueba activa")) {
        setTrialSent(true);
        goSuccess(session, true);
        return;
      }
      setError(message);
    }
  };

  const handlePreparePay = async () => {
    try {
      const created = await ensureAccount();
      if (!created) return;
    } catch (err) {
      setError(err?.message || "No se pudo crear la cuenta.");
    }
  };

  const handleApproved = async (subscriptionId) => {
    try {
      await attachPayPal({
        variables: {
          paypalSubscriptionId: subscriptionId,
          billingCycle,
        },
      });
      goSuccess(session, false);
    } catch (err) {
      setError(
        err?.message ||
          "PayPal aprobó el pago, pero no pudimos vincularlo. Escríbenos a KahalZerem@gmail.com.",
      );
    }
  };

  const busy = registering || requesting || attaching;
  const title = mode === "pay" ? "Pagar con PayPal" : "Solicitar prueba";

  return (
    <>
      <Dialog open={open} onClose={busy ? undefined : resetAndClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 800 }}>{title}</DialogTitle>
        <DialogContent>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            {planLabel ? `${planLabel}. ` : ""}
            {mode === "pay"
              ? "Crea la cuenta y confirma el pago aquí mismo. El acceso queda activo al aprobar PayPal."
              : "Un solo paso: creamos la cuenta y enviamos la solicitud de prueba. Te avisamos cuando la aprobemos."}
          </Typography>

          {!session && (
            <Stack spacing={1.5}>
              <ToggleButtonGroup
                exclusive
                size="small"
                value={billingCycle}
                onChange={(_, value) => value && setBillingCycle(value)}
              >
                <ToggleButton value="monthly">Mensual</ToggleButton>
                <ToggleButton value="annual">Anual</ToggleButton>
              </ToggleButtonGroup>
              <TextField
                label="Nombre de la iglesia"
                value={form.churchName}
                onChange={(e) => setForm({ ...form, churchName: e.target.value })}
                fullWidth
                required
              />
              <TextField
                label="Tu nombre"
                value={form.adminName}
                onChange={(e) => setForm({ ...form, adminName: e.target.value })}
                fullWidth
                required
              />
              <TextField
                label="Correo"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                fullWidth
                required
              />
              <TextField
                label="Contraseña"
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                fullWidth
                required
                helperText="Mínimo 8 caracteres"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={form.acceptTerms}
                    onChange={(e) =>
                      setForm({ ...form, acceptTerms: e.target.checked })
                    }
                  />
                }
                label={
                  <span>
                    Acepto los{" "}
                    <Link
                      component="button"
                      type="button"
                      onClick={() => setTermsOpen(true)}
                    >
                      Términos y Condiciones
                    </Link>
                  </span>
                }
              />
            </Stack>
          )}

          {mode === "pay" && session && paypal.ready && paypalPlanId && (
            <Box sx={{ mt: 1, minHeight: 120 }}>
              <Alert severity="success" sx={{ mb: 2 }}>
                Cuenta lista. Confirma la suscripción con PayPal.
              </Alert>
              <PayPalScriptProvider
                options={{
                  clientId: paypal.clientId,
                  intent: "subscription",
                  vault: true,
                  currency: "USD",
                }}
              >
                <PayPalButtons
                  style={{ layout: "vertical", shape: "pill", label: "subscribe" }}
                  createSubscription={(_data, actions) =>
                    actions.subscription.create({
                      plan_id: paypalPlanId,
                      custom_id: session.churchId,
                    })
                  }
                  onApprove={(data) => handleApproved(data.subscriptionID)}
                  onError={() =>
                    setError("PayPal no pudo abrir el pago. Inténtalo de nuevo.")
                  }
                />
              </PayPalScriptProvider>
            </Box>
          )}

          {mode === "pay" && session && !paypal.loading && (!paypal.ready || !paypalPlanId) && (
            <Alert severity="warning" sx={{ mt: 1 }}>
              PayPal no está listo para este plan. Puedes solicitar la prueba y
              pagar después.
            </Alert>
          )}

          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={resetAndClose} disabled={busy}>
            Cerrar
          </Button>
          {!session && mode === "trial" && (
            <Button variant="contained" onClick={handleTrial} disabled={busy}>
              {busy ? "Enviando…" : "Solicitar prueba"}
            </Button>
          )}
          {!session && mode === "pay" && (
            <Button variant="contained" onClick={handlePreparePay} disabled={busy || paypal.loading}>
              {registering ? "Creando cuenta…" : "Continuar a PayPal"}
            </Button>
          )}
          {session && mode === "pay" && (
            <Button variant="text" onClick={handleTrial} disabled={busy || trialSent}>
              Solicitar prueba en su lugar
            </Button>
          )}
        </DialogActions>
      </Dialog>

      <Dialog open={termsOpen} onClose={() => setTermsOpen(false)} fullWidth maxWidth="md">
        <DialogTitle>Términos y Condiciones</DialogTitle>
        <DialogContent dividers>
          <TermsContent />
        </DialogContent>
        <DialogActions>
          <Button
            variant="contained"
            onClick={() => {
              setForm((prev) => ({ ...prev, acceptTerms: true }));
              setTermsOpen(false);
            }}
          >
            Acepto los términos
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
