import { useRef, useState, type FormEvent } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { CONTACT_FIELDS, JOURNEY_CONTENT, JOURNEY_STAGES, validateContact, type ContactValues, type StageId, type ContactField } from "./journey-data";
const EMPTY: ContactValues = { name: "", company: "", role: "", contact: "", fleet: "" };
export function JourneyContactDialog({ stage }: { stage: StageId }) {
  const session = useRef(0);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string>(stage);
  const [values, setValues] = useState<ContactValues>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    const firstInvalid = CONTACT_FIELDS.find((field) => nextErrors[field.name]);
    if (firstInvalid) { document.getElementById(`journey-${firstInvalid.name}`)?.focus(); return; }
    const currentSession = session.current;
    setStatus("loading");
    // Preview-only demonstration requested in the brief. No data is stored or sent.
    await new Promise<void>((resolve) => window.setTimeout(resolve, 600));
    if (currentSession === session.current) setStatus("success");
  }
  return <Dialog open={open} onOpenChange={(next) => {
    session.current += 1;
    setOpen(next);
    if (next) { setSelected(stage); setValues(EMPTY); setErrors({}); setStatus("idle"); }
  }}>
    <DialogTrigger asChild><button className="journey-action">{JOURNEY_CONTENT.button}<span aria-hidden="true">↗</span></button></DialogTrigger>
    <DialogContent className="journey-dialog bg-card">
      <DialogTitle className="journey-dialog-title">{JOURNEY_CONTENT.button}</DialogTitle>
      <DialogDescription>Formulário de demonstração. Nenhum dado será enviado ou armazenado.</DialogDescription>
      {status === "success" ? <div role="status" className="journey-success"><p className="eyebrow text-brand">Demonstração concluída</p><p>{JOURNEY_CONTENT.success}</p><p className="text-sm text-muted-foreground">Esta é uma prévia da confirmação; nenhum contato foi enviado.</p></div> :
        <form onSubmit={submit} noValidate className="journey-form" aria-busy={status === "loading"}>
          {CONTACT_FIELDS.map((field) => <div key={field.name} className={field.name === "contact" ? "journey-field journey-field-wide" : "journey-field"}>
            <label htmlFor={`journey-${field.name}`}>{field.label}</label>
            <Input id={`journey-${field.name}`} name={field.name} type={field.type} autoComplete={field.autocomplete} required disabled={status === "loading"} value={values[field.name]} min={field.type === "number" ? 1 : undefined} step={field.type === "number" ? 1 : undefined} aria-invalid={!!errors[field.name]} aria-describedby={errors[field.name] ? `journey-${field.name}-error` : undefined} onChange={(event) => setValues({ ...values, [field.name]: event.target.value })} className="journey-input" />
            {errors[field.name] && <p id={`journey-${field.name}-error`} className="text-sm text-destructive" role="alert">{errors[field.name]}</p>}
          </div>)}
          <div className="journey-field journey-field-wide">
            <label id="journey-stage-label" htmlFor="journey-stage-select">Estágio com que se identifica <span className="text-muted-foreground">(opcional)</span></label>
            <Select value={selected} onValueChange={setSelected} disabled={status === "loading"}>
              <SelectTrigger id="journey-stage-select" aria-labelledby="journey-stage-label" className="journey-input"><SelectValue /></SelectTrigger>
              <SelectContent>{JOURNEY_STAGES.map((item) => <SelectItem key={item.id} value={item.id}>{item.id} | {item.title}</SelectItem>)}<SelectItem value="none">Não informar</SelectItem></SelectContent>
            </Select>
          </div>
          <button type="submit" className="journey-action journey-field-wide" disabled={status === "loading"}>{status === "loading" ? "Simulando envio…" : "Simular envio"}<span aria-hidden="true">↗</span></button>
        </form>}
    </DialogContent>
  </Dialog>;
}
