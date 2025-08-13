
let currentMode = 'revit';

async function generateViaAPI(mode, prompt) {
  try {
    const res = await fetch('/.netlify/functions/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode, prompt })
    });
    if (!res.ok) throw new Error('API error');
    const data = await res.json();
    return data.code;
  } catch (e) {
    return null;
  }
}


const promptEl = document.getElementById('prompt');
const codeEl = document.getElementById('code');
const codeLang = document.getElementById('codeLang');
const chatlog = document.getElementById('chatlog');

document.querySelectorAll('.mode').forEach(btn => {
  btn.addEventListener('click', () => {
    currentMode = btn.dataset.mode;
    codeLang.value = currentMode;
    document.querySelectorAll('.mode').forEach(b => b.classList.remove('ring-2','ring-sky-500'));
    btn.classList.add('ring-2','ring-sky-500');
  });
});

document.querySelectorAll('.example').forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    promptEl.value = a.dataset.prompt;
  });
});

document.getElementById('generate').addEventListener('click', () => {
  const prompt = promptEl.value.trim();
  if (!prompt) return alert('Please enter a prompt');
  generateViaAPI(currentMode, prompt).then(apiCode => {
    const code = apiCode || generateCode(currentMode, prompt);
    codeEl.textContent = code;
  });
  addLog('User', prompt);
  addLog('Copilot', 'Generated ' + label(currentMode) + ' code.');
});

document.getElementById('copyBtn').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(codeEl.textContent);
    toast('Code copied to clipboard');
  } catch (e) {
    alert('Copy failed');
  }
});

document.getElementById('clearBtn').addEventListener('click', () => {
  chatlog.innerHTML = '';
  toast('Session cleared');
});

document.getElementById('executeBtn').addEventListener('click', () => {
  toast('This is a demo — connect to your Revit add-in to execute.');
});

codeLang.addEventListener('change', () => {
  currentMode = codeLang.value;
  document.querySelector(`.mode[data-mode="${currentMode}"]`).click();
});

function label(mode) {
  return ({revit:'Revit API', 'dynamo-node':'Dynamo Nodes', python:'Python'})[mode] || mode;
}

// Simple code generator templates — replace with your real backend later.
function generateCode(mode, prompt) {
  switch(mode) {
    case 'revit':
      return `// Revit API stub generated for: ${prompt}
using Autodesk.Revit.DB;
using Autodesk.Revit.UI;

public class BIMLOGIQCommand : IExternalCommand
{
  public Result Execute(ExternalCommandData commandData, ref string message, ElementSet elements)
  {
    UIDocument uidoc = commandData.Application.ActiveUIDocument;
    Document doc = uidoc.Document;

    using (Transaction t = new Transaction(doc, "BIMLOGIQ Action"))
    {
      t.Start();
      // TODO: Translate prompt into actual Revit elements
      // Example: create a simple wall line as placeholder
      XYZ start = new XYZ(0,0,0);
      XYZ end = new XYZ(20,0,0);
      Line line = Line.CreateBound(start, end);
      // Wall.Create(doc, line, <WALLTYPE_ID>, <LEVEL_ID>, 10, 0, false, false);
      t.Commit();
    }
    return Result.Succeeded;
  }
}`;
    case 'dynamo-node':
      return `# Dynamo Nodes Graph (concept) for: ${prompt}
# Nodes:
# - Number sliders for dimensions
# - Line.ByStartPointEndPoint
# - Wall.ByCurveAndLevels
# Connect nodes accordingly.
{
  "Workspace": "BIMLOGIQ",
  "Nodes": [
    {"type":"Number","value":20,"name":"Length"},
    {"type":"Point.ByCoordinates","x":0,"y":0,"z":0,"name":"Start"},
    {"type":"Point.ByCoordinates","x":20,"y":0,"z":0,"name":"End"},
    {"type":"Line.ByStartPointEndPoint","inputs":["Start","End"]},
    {"type":"Wall.ByCurveAndLevels","inputs":["Line","Level 1","Level 2"]}
  ]
}`;
    default:
      return `# Python (RevitPythonShell/pyRevit) stub for: ${prompt}
from Autodesk.Revit.DB import *
from Autodesk.Revit.UI import *

uidoc = __revit__.ActiveUIDocument
doc = uidoc.Document

t = Transaction(doc, "BIMLOGIQ Action")
t.Start()

# TODO: Translate prompt into Revit operations
# Example: create placeholder geometry values here

t.Commit()`;
  }
}

function addLog(who, text) {
  const wrap = document.createElement('div');
  wrap.className = 'p-2 bg-slate-50 rounded-lg';
  wrap.innerHTML = `<strong>${who}:</strong> ${escapeHtml(text)}`;
  chatlog.appendChild(wrap);
  chatlog.scrollTop = chatlog.scrollHeight;
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
}

function toast(msg) {
  const t = document.createElement('div');
  t.textContent = msg;
  t.className = 'fixed bottom-4 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-3 py-2 rounded-lg shadow';
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 1800);
}

// PWA install prompt
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  document.getElementById('installBtn').classList.remove('hidden');
});
document.getElementById('installBtn').addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  document.getElementById('installBtn').classList.add('hidden');
});
