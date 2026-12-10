using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Windows.Forms;
using Microsoft.Win32;

[assembly: AssemblyTitle("Shaak4 VR Deals")]
[assembly: AssemblyCompany("Shaak4 VR")]
[assembly: AssemblyVersion("1.2.7.0")]

static class Setup
{
    const string Name = "Shaak4 VR Deals";
    const string FirefoxPage = "https://addons.mozilla.org/es-ES/firefox/addon/shaak4-vr-deals/";
    const string ChromePage = "chrome://extensions/";
    const string RegistryPath = @"Software\Microsoft\Windows\CurrentVersion\Uninstall\Shaak4VRDeals";
    static readonly string Root = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Shaak4VRDealsSetup");
    static readonly string Payload = Path.Combine(Root, "extension");
    static readonly string Installed = Path.Combine(Root, "Instalar-Shaak4VR.exe");

    [STAThread]
    static int Main(string[] args)
    {
        if (Array.IndexOf(args, "--verificar") >= 0)
        {
            using (var zip = OpenZip())
            {
                foreach (var entry in zip.Entries)
                    using (var source = entry.Open()) source.CopyTo(Stream.Null);
                return zip.GetEntry("manifest.json") != null && zip.Entries.Count == 8 ? 0 : 1;
            }
        }

        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        bool uninstall = Array.IndexOf(args, "--desinstalar") >= 0;
        using (var form = CreateWindow(uninstall))
            Application.Run(form);
        return 0;
    }

    static Form CreateWindow(bool uninstall)
    {
        var form = new Form {
            Text = Name + (uninstall ? " · Desinstalar" : " · Instalación para Windows"),
            StartPosition = FormStartPosition.CenterScreen, ClientSize = new Size(830, 705),
            AutoScaleMode = AutoScaleMode.Dpi, BackColor = Color.FromArgb(239, 244, 249),
            MinimumSize = new Size(770, 670), Font = new Font("Segoe UI", 10),
            Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath)
        };
        if (uninstall)
        {
            form.ClientSize = new Size(810, 460);
            form.MinimumSize = new Size(740, 410);
        }
        var tabs = new TabControl { Dock = DockStyle.Fill };
        AddTab(tabs, uninstall ? "Retirada" : "Antes de instalar", uninstall ?
            "1. Quita Shaak4 VR Deals en cada perfil donde lo añadiste. Los botones inferiores abren el gestor de extensiones de cada navegador.\r\n\r\n" +
            "2. Pulsa «Finalizar retirada» para borrar los archivos que copió este asistente y quitar su entrada de Agregar o quitar programas." :
            "Apoya al canal Shaak4. Si usas un código o enlace de afiliado, Shaak4 puede recibir una comisión o ventaja de creador.\r\n\r\n" +
            "Firefox · Abre la ficha de Mozilla Add-ons en Firefox. Revisa sus permisos y confirma allí con «Añadir a Firefox». Requiere conexión a Internet.\r\n\r\n" +
            "Chrome · Copia la edición 1.2.4 de Chrome. En las tiendas compatibles puede rellenar y pulsar «Aplicar» automáticamente. En Amazon y AliExpress muestra tarjetas de afiliado. El enlace se abre al pulsar la tarjeta. Consulta las pestañas para ver todos los permisos y enlaces.\r\n\r\n" +
            "Para cargarla en Chrome, activa «Modo de desarrollador» en Extensiones, pulsa «Cargar descomprimida» y pega la ruta con Ctrl+V. Al continuar con Chrome, el asistente copia esa ruta al portapapeles y abre la pestaña Extensiones.\r\n\r\n" +
            "El asistente se registra para tu usuario en Agregar o quitar programas. Desde allí podrás abrir el asistente de retirada y quitar la extensión desde el navegador.");
        AddTab(tabs, "Cupones y afiliados de Chrome", ReadResource("actividad.txt"));
        AddTab(tabs, "Permisos de Chrome", ReadResource("permisos.txt"));
        form.Controls.Add(tabs);

        var actions = new FlowLayoutPanel { Dock = DockStyle.Bottom, Height = 62, Padding = new Padding(12), WrapContents = false };
        if (uninstall)
        {
            AddButton(actions, "Extensiones de Firefox", () => Launch("firefox.exe", "about:addons"));
            AddButton(actions, "Extensiones de Chrome", () => Launch("chrome.exe", ChromePage));
            AddButton(actions, "Finalizar retirada", () => {
                if (MessageBox.Show(form, "¿Ya has quitado la extensión de los perfiles donde la añadiste?", Name,
                    MessageBoxButtons.YesNo, MessageBoxIcon.Question) != DialogResult.Yes)
                    return;
                Remove();
                form.Close();
            });
            AddButton(actions, "Cancelar", form.Close);
        }
        else
        {
            var selector = new TableLayoutPanel {
                Dock = DockStyle.Top, Height = 238, ColumnCount = 2, RowCount = 4,
                Padding = new Padding(18, 8, 18, 10)
            };
            selector.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 50));
            selector.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 50));
            selector.RowStyles.Add(new RowStyle(SizeType.Absolute, 35));
            selector.RowStyles.Add(new RowStyle(SizeType.Absolute, 29));
            selector.RowStyles.Add(new RowStyle(SizeType.Percent, 100));
            selector.RowStyles.Add(new RowStyle(SizeType.Absolute, 30));
            var title = new Label {
                Text = "Elige dónde instalar Shaak4 VR Deals", Dock = DockStyle.Fill,
                Font = new Font("Segoe UI", 17, FontStyle.Bold), ForeColor = Color.FromArgb(21, 37, 57)
            };
            var hint = new Label {
                Text = "Marca un navegador o los dos.", Dock = DockStyle.Fill,
                ForeColor = Color.FromArgb(53, 70, 91)
            };
            var selection = new Label {
                Text = "Ningún navegador seleccionado", Dock = DockStyle.Fill, TextAlign = ContentAlignment.MiddleLeft
            };
            selector.Controls.Add(title, 0, 0);
            selector.Controls.Add(hint, 0, 1);
            selector.SetColumnSpan(title, 2);
            selector.SetColumnSpan(hint, 2);
            var chrome = BrowserCard("Google Chrome", "Carga manual en Extensiones", "Chrome.png");
            var firefox = BrowserCard("Mozilla Firefox", "Desde Mozilla Add-ons", "Firefox.png");
            selector.Controls.Add(chrome, 0, 2);
            selector.Controls.Add(firefox, 1, 2);
            selector.Controls.Add(selection, 0, 3);
            selector.SetColumnSpan(selection, 2);
            form.Controls.Add(selector);
            var next = AddButton(actions, "Continuar", () => {
                if (chrome.Checked)
                    PrepareChrome();
                Register();

                var errors = new System.Collections.Generic.List<string>();
                if (firefox.Checked)
                    OpenSelected("firefox.exe", FirefoxPage, errors);
                if (chrome.Checked)
                    ShowChromeGuide(form, errors);
                else if (errors.Count > 0)
                    MessageBox.Show(form, string.Join("\r\n\r\n", errors), Name, MessageBoxButtons.OK, MessageBoxIcon.Warning);
                else
                    MessageBox.Show(form, "En la ficha de Mozilla, pulsa «Añadir a Firefox» y confirma los permisos.",
                        Name, MessageBoxButtons.OK, MessageBoxIcon.Information);
            });
            next.Enabled = false;
            next.BackColor = Color.FromArgb(255, 215, 83);
            EventHandler selectionChanged = (sender, args) => {
                next.Enabled = chrome.Checked || firefox.Checked;
                selection.Text = chrome.Checked && firefox.Checked ? "Seleccionados: Chrome y Firefox" :
                    chrome.Checked ? "Seleccionado: Chrome" :
                    firefox.Checked ? "Seleccionado: Firefox" : "Ningún navegador seleccionado";
            };
            chrome.CheckedChanged += selectionChanged;
            firefox.CheckedChanged += selectionChanged;
            AddButton(actions, "Guía de activación en Chrome", () => {
                if (!File.Exists(Path.Combine(Payload, "manifest.json")))
                    throw new InvalidOperationException("Primero marca Chrome y pulsa «Continuar».");
                ShowChromeGuide(form, new System.Collections.Generic.List<string>());
            });
            AddButton(actions, "Copiar ruta de Chrome", () => {
                if (!File.Exists(Path.Combine(Payload, "manifest.json")))
                    throw new InvalidOperationException("Primero elige Chrome y pulsa «Continuar».");
                CopyChromePath();
            });
        }
        form.Controls.Add(actions);
        return form;
    }

    static void ShowChromeGuide(Form owner, System.Collections.Generic.List<string> errors)
    {
        bool copied = true;
        try { CopyChromePath(); }
        catch (System.Runtime.InteropServices.ExternalException) { copied = false; }

        OpenSelected("chrome.exe", ChromePage, errors);
        using (var guide = CreateChromeGuide(copied, string.Join("\r\n", errors)))
            guide.ShowDialog(owner);
    }

    static Form CreateChromeGuide(bool copied, string launchError)
    {
        var guide = new Form {
            Text = "Cómo activar Shaak4 VR Deals en Chrome",
            StartPosition = FormStartPosition.CenterParent, AutoScaleMode = AutoScaleMode.Dpi,
            Font = new Font("Segoe UI", 10), ClientSize = new Size(720, 410),
            MinimumSize = new Size(690, 440), MinimizeBox = false, MaximizeBox = false,
            ShowInTaskbar = false
        };
        var layout = new TableLayoutPanel {
            Dock = DockStyle.Fill, ColumnCount = 1, RowCount = 4, Padding = new Padding(18)
        };
        layout.RowStyles.Add(new RowStyle(SizeType.Percent, 100));
        layout.RowStyles.Add(new RowStyle(SizeType.Absolute, 30));
        layout.RowStyles.Add(new RowStyle(SizeType.Absolute, 54));
        layout.RowStyles.Add(new RowStyle(SizeType.Absolute, 42));
        layout.Controls.Add(new RichTextBox {
            Dock = DockStyle.Fill, ReadOnly = true, BorderStyle = BorderStyle.None, BackColor = Color.White,
            DetectUrls = false,
            Text = "1. Ve a la ventana de Chrome que abrió el asistente. Si no aparece, pulsa «Abrir Extensiones» abajo. También puedes escribir " + ChromePage + " en la barra de direcciones de Chrome y pulsar Intro.\r\n\r\n" +
                "2. En la esquina superior derecha de Extensiones, activa «Modo de desarrollador».\r\n\r\n" +
                "3. Arriba a la izquierda, pulsa «Cargar descomprimida».\r\n\r\n" +
                "4. En la ventana de selección de carpeta, pega la ruta con Ctrl+V y pulsa «Seleccionar carpeta».\r\n\r\n" +
                "5. Comprueba que aparece «Shaak4 VR Deals (Auto)» en la lista. Si ya estaba instalada, pulsa «Recargar» en su tarjeta y actualiza la página de la tienda."
        }, 0, 0);
        layout.Controls.Add(new TextBox {
            Text = Payload, Dock = DockStyle.Fill, ReadOnly = true, AccessibleName = "Ruta de la extensión"
        }, 0, 1);
        var status = new Label {
            Dock = DockStyle.Fill,
            Text = (copied ? "Ruta copiada al portapapeles." : "Pulsa «Copiar ruta» o selecciona la ruta de arriba.") +
                (string.IsNullOrEmpty(launchError) ? "" : "\r\n" + launchError)
        };
        layout.Controls.Add(status, 0, 2);
        var buttons = new FlowLayoutPanel { Dock = DockStyle.Fill, WrapContents = false };
        AddButton(buttons, "Abrir Extensiones", () => Launch("chrome.exe", ChromePage));
        AddButton(buttons, "Copiar ruta", () => {
            CopyChromePath();
            status.Text = "Ruta copiada al portapapeles.";
        });
        guide.CancelButton = AddButton(buttons, "Cerrar guía", guide.Close);
        layout.Controls.Add(buttons, 0, 3);
        guide.Controls.Add(layout);
        return guide;
    }

    static void CopyChromePath()
    {
        Clipboard.SetDataObject(Payload, true, 5, 80);
    }

    static CheckBox BrowserCard(string name, string detail, string resource)
    {
        var card = new CheckBox {
            Appearance = Appearance.Button, Dock = DockStyle.Fill, Margin = new Padding(3, 5, 12, 4),
            Text = name + "\r\n" + detail, AccessibleName = name, AccessibleDescription = detail,
            Font = new Font("Segoe UI", 13, FontStyle.Bold), ImageAlign = ContentAlignment.MiddleLeft,
            TextAlign = ContentAlignment.MiddleLeft, TextImageRelation = TextImageRelation.ImageBeforeText,
            Padding = new Padding(18, 0, 10, 0), FlatStyle = FlatStyle.Flat,
            BackColor = Color.White, ForeColor = Color.FromArgb(21, 37, 57), Cursor = Cursors.Hand
        };
        using (var stream = typeof(Setup).Assembly.GetManifestResourceStream(resource))
        using (var image = Image.FromStream(stream))
            card.Image = new Bitmap(image, 68, 68);
        card.Disposed += (sender, args) => card.Image.Dispose();
        card.FlatAppearance.BorderSize = 2;
        card.FlatAppearance.BorderColor = Color.FromArgb(170, 185, 203);
        card.FlatAppearance.CheckedBackColor = Color.FromArgb(219, 234, 255);
        card.FlatAppearance.MouseOverBackColor = Color.FromArgb(232, 241, 252);
        card.CheckedChanged += (sender, args) => {
            card.Text = (card.Checked ? "✓ " : "") + name + "\r\n" + detail;
            card.FlatAppearance.BorderColor = card.Checked ? Color.FromArgb(32, 90, 177) : Color.FromArgb(170, 185, 203);
        };
        return card;
    }

    static void OpenSelected(string browser, string url, System.Collections.Generic.List<string> errors)
    {
        try
        {
            Launch(browser, url);
        }
        catch (InvalidOperationException error)
        {
            errors.Add(error.Message);
        }
    }

    static void AddTab(TabControl tabs, string title, string body)
    {
        var page = new TabPage(title) { Padding = new Padding(14) };
        page.Controls.Add(new RichTextBox {
            Dock = DockStyle.Fill, ReadOnly = true, BackColor = Color.White, Text = body,
            BorderStyle = BorderStyle.None, DetectUrls = false
        });
        tabs.TabPages.Add(page);
    }

    static Button AddButton(FlowLayoutPanel row, string label, Action action)
    {
        var button = new Button { Text = label, AutoSize = true, Height = 32 };
        button.Click += (sender, args) => {
            try { action(); }
            catch (Exception error) { MessageBox.Show(row.FindForm(), error.Message, Name, MessageBoxButtons.OK, MessageBoxIcon.Warning); }
        };
        row.Controls.Add(button);
        return button;
    }

    static void Launch(string browser, string url)
    {
        try
        {
            bool chrome = browser == "chrome.exe";
            string executable = chrome ? FindChrome() : browser;
            string arguments = chrome && url == ChromePage ? "--new-window " + url : url;
            Process.Start(new ProcessStartInfo(executable, arguments) {
                UseShellExecute = !Path.IsPathRooted(executable)
            });
        }
        catch (System.ComponentModel.Win32Exception)
        {
            throw new InvalidOperationException("Abre esta dirección en " + browser.Replace(".exe", "") + ":\r\n" + url);
        }
    }

    static string FindChrome()
    {
        const string appPath = @"Software\Microsoft\Windows\CurrentVersion\App Paths\chrome.exe";
        foreach (var hive in new[] { Registry.CurrentUser, Registry.LocalMachine })
        {
            using (var key = hive.OpenSubKey(appPath))
            {
                string executable = key == null ? null : key.GetValue(null) as string;
                if (executable != null && File.Exists(executable.Trim('"')))
                    return executable.Trim('"');
            }
        }

        foreach (var folder in new[] { Environment.SpecialFolder.ProgramFiles, Environment.SpecialFolder.ProgramFilesX86,
            Environment.SpecialFolder.LocalApplicationData })
        {
            string executable = Path.Combine(Environment.GetFolderPath(folder), @"Google\Chrome\Application\chrome.exe");
            if (File.Exists(executable))
                return executable;
        }

        return "chrome.exe";
    }

    static void Register()
    {
        Directory.CreateDirectory(Root);
        var executable = Application.ExecutablePath;
        if (!string.Equals(executable, Installed, StringComparison.OrdinalIgnoreCase))
            File.Copy(executable, Installed, true);
        using (var key = Registry.CurrentUser.CreateSubKey(RegistryPath))
        {
            key.SetValue("DisplayName", Name);
            key.SetValue("Publisher", "Shaak4 VR");
            key.SetValue("DisplayVersion", "1.2.7");
            key.SetValue("DisplayIcon", Installed);
            key.SetValue("UninstallString", "\"" + Installed + "\" --desinstalar");
            key.SetValue("NoModify", 1, RegistryValueKind.DWord);
            key.SetValue("NoRepair", 1, RegistryValueKind.DWord);
        }
    }

    static void PrepareChrome()
    {
        PrepareChromeFiles(Root, Payload);
    }

    static void PrepareChromeFiles(string root, string payload)
    {
        foreach (var directory in new[] { root, payload, Path.Combine(payload, "icons") })
            if (Directory.Exists(directory) && (File.GetAttributes(directory) & FileAttributes.ReparsePoint) != 0)
                throw new IOException("La carpeta instalada redirige a otro lugar: " + directory);

        Directory.CreateDirectory(root);
        var staging = Path.Combine(root, "preparando-" + Guid.NewGuid().ToString("N"));
        try
        {
            using (var zip = OpenZip())
            {
                zip.ExtractToDirectory(staging);
                if (!Directory.Exists(payload))
                {
                    Directory.Move(staging, payload);
                    return;
                }

                // Preserve the folder registered in Chrome. Replace the manifest after the other files.
                Directory.CreateDirectory(Path.Combine(payload, "icons"));
                foreach (var entry in zip.Entries)
                    if (entry.FullName != "manifest.json")
                        ReplacePayloadFile(staging, payload, entry.FullName);
                ReplacePayloadFile(staging, payload, "manifest.json");
                // Retire the worker shipped by previous versions of this installer.
                File.Delete(Path.Combine(payload, "background.js"));
            }
        }
        finally
        {
            if (Directory.Exists(staging)) Directory.Delete(staging, true);
        }
    }

    static void ReplacePayloadFile(string staging, string payload, string name)
    {
        string source = Path.Combine(staging, name);
        string destination = Path.Combine(payload, name);
        if (File.Exists(destination))
            File.Replace(source, destination, null);
        else
            File.Move(source, destination);
    }

    static void Remove()
    {
        // Delete only the individual files belonging to this package.
        foreach (var directory in new[] { Root, Payload, Path.Combine(Payload, "icons") })
            if (Directory.Exists(directory) && (File.GetAttributes(directory) & FileAttributes.ReparsePoint) != 0)
                throw new IOException("La carpeta instalada redirige a otro lugar: " + directory);
        using (var zip = OpenZip())
            foreach (var entry in zip.Entries)
                if (File.Exists(Path.Combine(Payload, entry.FullName))) File.Delete(Path.Combine(Payload, entry.FullName));
        if (Directory.Exists(Payload)) File.Delete(Path.Combine(Payload, "background.js"));
        foreach (var directory in new[] { Path.Combine(Payload, "icons"), Payload })
            if (Directory.Exists(directory) && Directory.GetFileSystemEntries(directory).Length == 0)
                Directory.Delete(directory);

        var processId = Process.GetCurrentProcess().Id;
        var command = "Wait-Process -Id " + processId + " -ErrorAction SilentlyContinue; " +
            "Remove-Item -LiteralPath '" + Installed.Replace("'", "''") + "' -Force -ErrorAction SilentlyContinue; " +
            "$folder = '" + Root.Replace("'", "''") + "'; " +
            "if ((Test-Path -LiteralPath $folder) -and -not (Get-ChildItem -LiteralPath $folder -Force)) { Remove-Item -LiteralPath $folder }";
        var encoded = Convert.ToBase64String(System.Text.Encoding.Unicode.GetBytes(command));
        Process.Start(new ProcessStartInfo(
            Path.Combine(Environment.SystemDirectory, @"WindowsPowerShell\v1.0\powershell.exe"),
            "-NoProfile -NonInteractive -EncodedCommand " + encoded) { UseShellExecute = false, CreateNoWindow = true });
        Registry.CurrentUser.DeleteSubKeyTree(RegistryPath, false);
    }

    static ZipArchive OpenZip()
    {
        return new ZipArchive(typeof(Setup).Assembly.GetManifestResourceStream("extension.zip"), ZipArchiveMode.Read);
    }

    static string ReadResource(string resource)
    {
        using (var stream = typeof(Setup).Assembly.GetManifestResourceStream(resource))
        using (var reader = new StreamReader(stream)) return reader.ReadToEnd();
    }
}
