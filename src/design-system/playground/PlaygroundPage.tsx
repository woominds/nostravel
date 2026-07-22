import { useState } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  Globe2,
  Mail,
  MapPin,
  Plus,
  Save,
  Search,
  Settings,
  Trash2,
  User,
} from "lucide-react";
import {
  NTButton,
  NTCheckbox,
  NTInput,
  NTSelect,
  NTSwitch,
  NTTextarea,
} from "../../components/ui";
import type { NTSelectOption } from "../../components/ui";
import "./PlaygroundPage.css";

const sections = [
  "Foundations",
  "Buttons",
  "Fields & Inputs",
  "Selects",
  "Textareas",
  "Checkboxes",
  "Switches",
  "Passenger Selector",
  "Date Picker",
  "Feedback",
];

const colorTokens = [
  { name: "Primary", variable: "--nt-color-primary-500", value: "#FF634A" },
  { name: "Information", variable: "--nt-color-info-500", value: "#2BCFCE" },
  { name: "Background", variable: "--nt-color-background", value: "#FAFAFA" },
  { name: "Border", variable: "--nt-color-border", value: "#CDCDCF" },
  { name: "Muted", variable: "--nt-color-muted", value: "#939599" },
];

const branchOptions: NTSelectOption[] = [
  {
    value: "jardin",
    label: "Barrio Jardín",
    description: "Ricchieri 3304, Local 4",
    icon: <Building2 />,
  },
  {
    value: "general-paz",
    label: "General Paz",
    description: "Ovidio Lagos 56",
    icon: <Building2 />,
  },
];

const destinationOptions: NTSelectOption[] = [
  {
    value: "madrid",
    label: "Madrid",
    description: "España",
    icon: <MapPin />,
  },
  {
    value: "miami",
    label: "Miami",
    description: "Estados Unidos",
    icon: <MapPin />,
  },
  {
    value: "rio",
    label: "Río de Janeiro",
    description: "Brasil",
    icon: <MapPin />,
  },
  {
    value: "cancun",
    label: "Cancún",
    description: "México",
    icon: <MapPin />,
  },
  {
    value: "roma",
    label: "Roma",
    description: "Italia",
    icon: <MapPin />,
  },
];

const countryOptions: NTSelectOption[] = [
  { value: "argentina", label: "Argentina", icon: <Globe2 /> },
  { value: "brasil", label: "Brasil", icon: <Globe2 /> },
  { value: "chile", label: "Chile", icon: <Globe2 /> },
  {
    value: "uruguay",
    label: "Uruguay",
    icon: <Globe2 />,
    disabled: true,
    description: "Temporalmente no disponible",
  },
];

export function PlaygroundPage() {
  const [search, setSearch] = useState("Córdoba");
  const [email, setEmail] = useState("");
  const [branch, setBranch] = useState<string | null>("jardin");
  const [destination, setDestination] = useState<string | null>(null);
  const [country, setCountry] = useState<string | null>("argentina");
  const [emptySelect, setEmptySelect] = useState<string | null>(null);

  const [notes, setNotes] = useState("");
  const [autoNotes, setAutoNotes] = useState(
    "Este textarea crece automáticamente a medida que se agrega contenido.",
  );
  const [compactNote, setCompactNote] = useState("Texto breve.");

  const [termsAccepted, setTermsAccepted] = useState(false);
  const [sendDocuments, setSendDocuments] = useState(true);
  const [selectedAll, setSelectedAll] = useState(false);

  const [candeEnabled, setCandeEnabled] = useState(true);
const [notificationsEnabled, setNotificationsEnabled] = useState(false);
const [publicBudget, setPublicBudget] = useState(true);

  return (
    <div className="playground">
      <aside className="playground__sidebar">
        <div className="playground__brand">
          <div className="playground__brand-mark">NT</div>

          <div>
            <strong>NOSTRAVEL</strong>
            <span>UI Playground</span>
          </div>
        </div>

        <nav className="playground__nav" aria-label="Secciones del playground">
          {sections.map((section, index) => (
            <a
              className={
                index === 0
                  ? "playground__nav-item is-active"
                  : "playground__nav-item"
              }
              href={`#${section
                .toLowerCase()
                .replaceAll(" ", "-")
                .replace("&", "and")}`}
              key={section}
            >
              {section}
            </a>
          ))}
        </nav>
      </aside>

      <main className="playground__main">
        <header className="playground__header">
          <div>
            <p className="nt-eyebrow">NOSTRAVEL UI</p>

            <h1>Foundation &amp; UI Playground</h1>

            <p>
              Documentación viva de tokens, componentes, estados y patrones de
              uso.
            </p>
          </div>

          <span className="playground__version">v0.5.0</span>
        </header>

        <section className="playground__section" id="foundations">
          <div className="playground__section-heading">
            <div>
              <span className="playground__section-index">01</span>
              <h2>Foundations</h2>
            </div>

            <p>Primary actualizado oficialmente a #FF634A.</p>
          </div>

          <div className="playground__card-grid">
            {colorTokens.map((token) => (
              <article className="playground__color-card" key={token.variable}>
                <div
                  className="playground__color-swatch"
                  style={{ background: `var(${token.variable})` }}
                />

                <div>
                  <strong>{token.name}</strong>
                  <span>{token.value}</span>
                  <code>{token.variable}</code>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="playground__section" id="buttons">
          <div className="playground__section-heading">
            <div>
              <span className="playground__section-index">02</span>
              <h2>Buttons</h2>
            </div>

            <p>Botones de texto, icon-only, shortcuts y estados.</p>
          </div>

          <div className="playground__demo-card">
            <div className="playground__demo-group">
              <h3>Variantes</h3>

              <div className="playground__button-row">
                <NTButton leadingIcon={<Save />}>Guardar</NTButton>

                <NTButton variant="secondary" leadingIcon={<Plus />}>
                  Nuevo
                </NTButton>

                <NTButton variant="ghost" trailingIcon={<ArrowRight />}>
                  Ver detalle
                </NTButton>

                <NTButton variant="danger" leadingIcon={<Trash2 />}>
                  Eliminar
                </NTButton>
              </div>
            </div>

            <div className="playground__demo-group">
              <h3>Icon only</h3>

              <div className="playground__button-row">
                <NTButton
                  iconOnly
                  accessibleLabel="Agregar"
                  leadingIcon={<Plus />}
                />

                <NTButton
                  iconOnly
                  accessibleLabel="Configuración"
                  variant="secondary"
                  leadingIcon={<Settings />}
                />

                <NTButton
                  iconOnly
                  accessibleLabel="Eliminar"
                  variant="danger"
                  leadingIcon={<Trash2 />}
                />
              </div>
            </div>

            <div className="playground__demo-group">
              <h3>Estados y shortcuts</h3>

              <div className="playground__button-row">
                <NTButton loading>Guardando</NTButton>
                <NTButton disabled>Deshabilitado</NTButton>

                <NTButton variant="secondary" leadingIcon={<Check />}>
                  Confirmado
                </NTButton>

                <NTButton shortcut="⌘S" leadingIcon={<Save />}>
                  Guardar
                </NTButton>
              </div>
            </div>
          </div>
        </section>

        <section className="playground__section" id="fields-and-inputs">
          <div className="playground__section-heading">
            <div>
              <span className="playground__section-index">03</span>
              <h2>Fields &amp; Inputs</h2>
            </div>

            <p>Label, helper, error, required, optional, iconos y acciones.</p>
          </div>

          <div className="playground__demo-card">
            <div className="playground__form-grid">
              <NTInput
                label="Nombre del pasajero"
                placeholder="Ingresá el nombre completo"
                leadingIcon={<User />}
                required
              />

              <NTInput
                label="Correo electrónico"
                type="email"
                placeholder="nombre@empresa.com"
                leadingIcon={<Mail />}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                helperText="Se utilizará para enviar documentación."
                optional
              />

              <NTInput
                label="Buscar destino"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                onClear={() => setSearch("")}
                clearable
                leadingIcon={<Search />}
                helperText="Podés buscar por ciudad, aeropuerto o país."
              />

              <NTInput
                label="Contraseña"
                type="password"
                placeholder="Ingresá tu contraseña"
                showPasswordToggle
                required
              />

              <NTInput
                label="Código de reserva"
                value="ABC123"
                error="El código ingresado no corresponde a una reserva activa."
                onChange={() => undefined}
              />

              <NTInput
                label="Sucursal"
                value="Barrio Jardín"
                disabled
                onChange={() => undefined}
              />

              <NTInput
                label="Observaciones"
                placeholder="Información adicional"
                counter="0/80"
              />

              <NTInput
                label="Código promocional"
                placeholder="Ej.: VERANO26"
                inputSize="sm"
                trailingIcon={<Check />}
              />
            </div>
          </div>
        </section>

        <section className="playground__section" id="selects">
          <div className="playground__section-heading">
            <div>
              <span className="playground__section-index">04</span>
              <h2>Selects</h2>
            </div>

            <p>
              Select personalizado con búsqueda, clear, errores, opciones
              deshabilitadas y navegación por teclado.
            </p>
          </div>

          <div className="playground__demo-card">
            <div className="playground__form-grid">
              <NTSelect
                label="Sucursal"
                placeholder="Seleccionar sucursal"
                options={branchOptions}
                value={branch}
                onChange={(value) => setBranch(value)}
                helperText="Sucursal responsable de la operación."
                required
              />

              <NTSelect
                label="Destino"
                placeholder="Buscar destino"
                options={destinationOptions}
                value={destination}
                onChange={(value) => setDestination(value)}
                searchable
                clearable
                searchPlaceholder="Buscar ciudad o país..."
                helperText="Podés buscar por ciudad o país."
              />

              <NTSelect
                label="País de residencia"
                placeholder="Seleccionar país"
                options={countryOptions}
                value={country}
                onChange={(value) => setCountry(value)}
                clearable
                optional
              />

              <NTSelect
                label="Estado con error"
                placeholder="Seleccionar estado"
                options={[
                  { value: "activo", label: "Activo" },
                  { value: "pendiente", label: "Pendiente" },
                  { value: "cerrado", label: "Cerrado" },
                ]}
                value={emptySelect}
                onChange={(value) => setEmptySelect(value)}
                error="Seleccioná un estado para continuar."
                required
              />

              <NTSelect
                label="Select deshabilitado"
                placeholder="No disponible"
                options={branchOptions}
                value="general-paz"
                onChange={() => undefined}
                disabled
              />

              <NTSelect
                label="Tamaño compacto"
                placeholder="Seleccionar opción"
                options={[
                  { value: "uno", label: "Opción uno" },
                  { value: "dos", label: "Opción dos" },
                ]}
                value={null}
                onChange={() => undefined}
                size="sm"
              />
            </div>
          </div>
        </section>

        <section className="playground__section" id="textareas">
          <div className="playground__section-heading">
            <div>
              <span className="playground__section-index">05</span>
              <h2>Textareas</h2>
            </div>

            <p>
              Áreas de texto con contador, auto-resize, clear, error, disabled y
              diferentes tamaños.
            </p>
          </div>

          <div className="playground__demo-card">
            <div className="playground__form-grid">
              <NTTextarea
                label="Observaciones"
                placeholder="Ingresá información adicional sobre la reserva"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                onClear={() => setNotes("")}
                helperText="Incluí preferencias, restricciones o datos relevantes."
                maxLength={500}
                showCounter
                clearable
                required
              />

              <NTTextarea
                label="Descripción con crecimiento automático"
                value={autoNotes}
                onChange={(event) => setAutoNotes(event.target.value)}
                onClear={() => setAutoNotes("")}
                helperText="Crece hasta un máximo de seis líneas."
                minRows={2}
                maxRows={6}
                autoResize
                clearable
                optional
              />

              <NTTextarea
                label="Estado con error"
                placeholder="Explicá el motivo"
                error="Este campo es obligatorio para continuar."
                minRows={4}
                required
              />

              <NTTextarea
                label="Textarea deshabilitado"
                value="La información fue importada y no puede modificarse."
                onChange={() => undefined}
                disabled
                minRows={4}
              />

              <NTTextarea
                label="Tamaño compacto"
                value={compactNote}
                onChange={(event) => setCompactNote(event.target.value)}
                onClear={() => setCompactNote("")}
                textareaSize="sm"
                minRows={2}
                maxLength={120}
                showCounter
                clearable
              />

              <NTTextarea
                label="Área amplia"
                placeholder="Escribí una descripción extensa"
                textareaSize="lg"
                minRows={5}
                resize="both"
                helperText="Este ejemplo permite redimensionar en ambas direcciones."
              />
            </div>
          </div>
        </section>

        <section className="playground__section" id="checkboxes">
          <div className="playground__section-heading">
            <div>
              <span className="playground__section-index">06</span>
              <h2>Checkboxes</h2>
            </div>

            <p>
              Selección binaria con estados checked, indeterminate, disabled,
              error y diferentes tamaños.
            </p>
          </div>

          <div className="playground__demo-card">
            <div className="playground__demo-group">
              <h3>Estados principales</h3>

              <div className="playground__form-grid">
                <NTCheckbox
                  label="Aceptar términos y condiciones"
                  description="Confirmo que leí y acepto las condiciones generales."
                  checked={termsAccepted}
                  onChange={(event) =>
                    setTermsAccepted(event.target.checked)
                  }
                  required
                />

                <NTCheckbox
                  label="Enviar documentación por correo"
                  description="El pasajero recibirá vouchers, itinerarios y comprobantes."
                  checked={sendDocuments}
                  onChange={(event) =>
                    setSendDocuments(event.target.checked)
                  }
                />

                <NTCheckbox
                  label="Seleccionar todos"
                  description="Algunos elementos de la lista están seleccionados."
                  checked={selectedAll}
                  indeterminate={!selectedAll}
                  onChange={(event) =>
                    setSelectedAll(event.target.checked)
                  }
                />

                <NTCheckbox
                  label="Confirmar datos del pasajero"
                  description="Verificá nombres, documentos y fechas de nacimiento."
                  error="Debés confirmar los datos antes de continuar."
                  required
                />

                <NTCheckbox
                  label="Emisión automática"
                  description="Esta opción no está disponible para este proveedor."
                  disabled
                />

                <NTCheckbox
                  label="Servicio incluido"
                  description="La opción está seleccionada pero no puede modificarse."
                  checked
                  disabled
                  readOnly
                />
              </div>
            </div>

            <div className="playground__demo-group">
              <h3>Tamaños</h3>

              <div className="playground__checkbox-size-list">
                <NTCheckbox
                  label="Tamaño pequeño"
                  description="Útil en tablas y espacios compactos."
                  checkboxSize="sm"
                  defaultChecked
                />

                <NTCheckbox
                  label="Tamaño mediano"
                  description="Tamaño estándar para formularios."
                  checkboxSize="md"
                  defaultChecked
                />

                <NTCheckbox
                  label="Tamaño grande"
                  description="Mayor superficie táctil y jerarquía visual."
                  checkboxSize="lg"
                  defaultChecked
                />
              </div>
            </div>

            <div className="playground__demo-group">
              <h3>Variantes de contenido</h3>

              <div className="playground__form-grid">
                <NTCheckbox label="Solo etiqueta" />

                <NTCheckbox
                  label="Campo opcional"
                  description="Podés completar esta selección más adelante."
                  optional
                />

                <NTCheckbox
                  aria-label="Checkbox sin etiqueta visible"
                  defaultChecked
                />

                <NTCheckbox
                  label="Estado indeterminado"
                  indeterminate
                />
              </div>
            </div>
          </div>
        </section>
        <section className="playground__section" id="switches">
  <div className="playground__section-heading">
    <div>
      <span className="playground__section-index">07</span>
      <h2>Switches</h2>
    </div>

    <p>
      Interruptores para activar o desactivar funcionalidades del sistema.
    </p>
  </div>

  <div className="playground__demo-card">
    <div className="playground__demo-group">
      <h3>Estados principales</h3>

      <div className="playground__form-grid">
        <NTSwitch
          label="Habilitar CANDE"
          description="La IA responderá automáticamente fuera del horario."
          checked={candeEnabled}
          onChange={(event) => setCandeEnabled(event.target.checked)}
        />

        <NTSwitch
          label="Notificaciones"
          description="Recibir notificaciones push y sonoras."
          checked={notificationsEnabled}
          onChange={(event) =>
            setNotificationsEnabled(event.target.checked)
          }
        />

        <NTSwitch
          label="Presupuesto público"
          description="Disponible mediante enlace público."
          checked={publicBudget}
          onChange={(event) => setPublicBudget(event.target.checked)}
          required
        />

        <NTSwitch
          label="Modo mantenimiento"
          description="No disponible."
          disabled
        />

        <NTSwitch
          label="Error"
          description="Debe activarse para continuar."
          error="Este campo es obligatorio."
        />
      </div>
    </div>

    <div className="playground__demo-group">
      <h3>Tamaños</h3>

      <div className="playground__checkbox-size-list">
        <NTSwitch
          label="Small"
          switchSize="sm"
          defaultChecked
        />

        <NTSwitch
          label="Medium"
          switchSize="md"
          defaultChecked
        />

        <NTSwitch
          label="Large"
          switchSize="lg"
          defaultChecked
        />
      </div>
    </div>

    <div className="playground__demo-group">
      <h3>Etiqueta izquierda</h3>

      <NTSwitch
        label="Activar sincronización"
        description="La etiqueta aparece a la izquierda."
        labelPosition="left"
        defaultChecked
      />
    </div>
  </div>
</section>

      </main>
    </div>
  );
}

