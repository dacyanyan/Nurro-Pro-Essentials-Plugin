const { entrypoints } = require("uxp");

showAlert = () => {
  alert("This is an alert message");
}

function showPanel2() {
  const dialog = document.createElement("dialog");
  dialog.style.background = "#1B1B1B";
  dialog.style.color = "white";
  dialog.style.padding = "0px";
  dialog.style.borderRadius = "0px";
  dialog.style.width = "450px";
  dialog.style.height = "580px";

  dialog.innerHTML = `
    <form method="dialog" style="display:flex; flex-direction:column; gap:10px;">
      <menu style="display:flex; justify-content:flex-end; gap:8px;">
        <button id="closeBtn" uxp-variant="secondary">Tutup</button>
      </menu>
      <sp-div class="">
        <img src="image/modal-confirm-cover.png" style="width: 100%; height: 209.7px; object-fit: cover;"></img>
      </sp-div>
      <sp-div class="px-10 text-center" style="padding-top: 35px">
        <sp-span style="font-size: 20px; font-weight:bold">
          Welcome to Creativerse Squad !
        </sp-span>
      </sp-div>
      <sp-div style="display: flex; justify-content: center">
        <sp-div class="px-10 text-center" style="padding-top: 20px; width: 388px">
          <sp-span style="font-size: 11px; color: #9F9F9F">
            You're officially part of our creative family By purchasing the original version, you're not only unlocking the full potential of this plugin. We put our heart into every feature, and your support keeps that heart beating.
          </sp-span>
        </sp-div>
      </sp-div>
      <sp-div style="display: flex; justify-content: center">
        <sp-div class="px-10 text-center" style="padding-top: 23px; width: 243px">
          <sp-span style="font-size: 14px; font-weight:600">
            Keep Making Magic Happen Made with Passion & Powered by You
          </sp-span>
        </sp-div>
      </sp-div>
      <sp-div style="display: flex; justify-content: center">
        <sp-div class="px-10 text-center" style="padding-top: 20px; width: 388px">
          <sp-span style="font-size: 11px; color: #9F9F9F">
            Special Regards
          </sp-span>
        </sp-div>
      </sp-div>
      <sp-div style="display: flex; justify-content: center; padding-top: 10px; padding-bottom: 10px">
        <img src="logo/logo-v2.png" style="width: 31px; height: 31px; margin-right: 8px;"></img>
      </sp-div>
      <sp-div style="display: flex; justify-content: center">
        <sp-div class="px-10 text-center" style="width: 243px">
          <sp-span style="font-size: 12px; font-weight:500">
            Nurro Pro Teams
          </sp-span>
        </sp-div>
      </sp-div>

      <sp-div class="flex justify-between"
        style="padding-top: 15px; text-align: start; align-items: end; margin: 0px; padding-left: 20px; padding-right: 20px">
        <sp-div>
          <sp-div class="flex" style="flex-wrap: column;">
            <sp-span class="font-bold text-12" style="color: #9F9F9F; font-weight: 200; font-size: 10px; font-size: 12px;">
              Plugins Dev
            </sp-span>
          </sp-div>
          <sp-div>
            <sp-span class="font-bold text-12" style="color: white; font-weight: 500; font-size: 10px; font-size: 12px;">
              @bynurro teams
            </sp-span>
          </sp-div>
        </sp-div>
        <sp-div>
          <sp-span class="font-bold text-12" style="color: white; font-weight: 500; font-size: 10px; font-size: 12px;">
            Version 01
          </sp-span>
        </sp-div>
      </sp-div>
    </form>
  `;

  dialog.querySelector("#closeBtn").addEventListener("click", () => dialog.close());
  document.body.appendChild(dialog);
  dialog.showModal();
}

entrypoints.setup({
  commands: {
    showAlert,
  },
  panels: {
    vanilla: {
      async show(node) {
        const data = await loadData();
        if (data.licenseKey != null) {
          document.getElementById('input-licenses').value = data.licenseKey;
          document.getElementById('input-licenses').dispatchEvent(new Event('input'));
        }

        if (data.unsplashApiKey != null) {
          document.getElementById('input-unsplash-api-key').value = data.unsplashApiKey;
          document.getElementById('input-unsplash-api-key').dispatchEvent(new Event('input'));
        }

        if (data.nanobananaApiKey != null) {
          document.getElementById('input-nanobanana-api-key').value = data.nanobananaApiKey;
          document.getElementById('input-nanobanana-api-key').dispatchEvent(new Event('input'));
        }
      }
    }
  }
});

// Start 
const input = document.querySelectorAll('input[type="password"]');
input.forEach(item => {
  item.type = "text";

  const initialValue = item.value || "";
  item.dataset.realValue = initialValue;

  item.value = '•'.repeat(initialValue.length);

  item.addEventListener("input", (event) => {
    console.log(event.target.value);
    const val = event.target.value;
    let real = event.target.dataset.realValue;

    if (val.length < real.length) {
      real = real.slice(0, val.length);
    } else {
      if (real.length != 0) {
        real += val.slice(-1);
      } else {
        real = val;
      }
    }

    event.target.dataset.realValue = real;
    event.target.value = '•'.repeat(real.length);
    console.log(event.target.dataset.realValue);
  }, true);
});
// End

const fs = require("uxp").storage.localFileSystem;

// Simpan data JSON
async function saveData(data) {
  const pluginFolder = await fs.getDataFolder(); // folder plugin kamu
  const file = await pluginFolder.createFile("data.json", { overwrite: true });
  await file.write(JSON.stringify(data));
}

// Baca data JSON
async function loadData() {
  const pluginFolder = await fs.getDataFolder();
  const entries = await pluginFolder.getEntries();

  const file = entries.find(e => e.name === "data.json");
  if (!file) return null;

  const content = await file.read();
  return JSON.parse(content);
}

// Add image from url to canvar
async function openImageFromUrl(url) {
  const { app } = require("photoshop");
  const fs = require("uxp").storage.localFileSystem;

  try {
    // Ambil data gambar dari URL
    const response = await fetch(url);
    const arrayBuffer = await response.arrayBuffer();

    // Simpan sementara ke file lokal (karena app.open butuh file)
    const tempFolder = await fs.getTemporaryFolder();
    const tempFile = await tempFolder.createFile("temp_image.jpg", { overwrite: true });
    await tempFile.write(arrayBuffer);

    // Buka file itu di Photoshop
    console.log(tempFile.nativePath);
    await app.open(tempFile);

    console.log("Gambar berhasil dibuka di Photoshop!");
  } catch (err) {
    console.error("Gagal membuka gambar:", err);
  }
}

async function openImageFromBase64(base64String) {
  const { app } = require("photoshop");
  const fs = require("uxp").storage.localFileSystem;

  try {
    // Deteksi ekstensi dari prefix base64
    const match = base64String.match(/^data:image\/(\w+);base64,/);
    const ext = match ? match[1] : "jpg";

    // Hapus prefix "data:image/xxx;base64,"
    const cleanedBase64 = base64String.replace(/^data:image\/\w+;base64,/, "");

    // Ubah base64 → ArrayBuffer (tanpa atob)
    const arrayBuffer = base64ToArrayBuffer(cleanedBase64);

    // Simpan sementara ke file lokal
    const tempFolder = await fs.getTemporaryFolder();
    const tempFile = await tempFolder.createFile(`temp_image.${ext}`, { overwrite: true });
    await tempFile.write(arrayBuffer);

    // Buka file di Photoshop
    console.log("Membuka:", tempFile.nativePath);
    await app.open(tempFile);

    console.log("Gambar berhasil dibuka di Photoshop!");
  } catch (err) {
    console.error("Gagal membuka gambar:", err);
  }
}

function base64Encode(str) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
  let output = '';
  let i = 0;

  while (i < str.length) {
    const c1 = str.charCodeAt(i++);
    const c2 = str.charCodeAt(i++);
    const c3 = str.charCodeAt(i++);

    const e1 = c1 >> 2;
    const e2 = ((c1 & 3) << 4) | (c2 >> 4);
    const e3 = ((c2 & 15) << 2) | (c3 >> 6);
    const e4 = c3 & 63;

    if (isNaN(c2)) {
      output += chars.charAt(e1) + chars.charAt(e2) + '==';
    } else if (isNaN(c3)) {
      output += chars.charAt(e1) + chars.charAt(e2) + chars.charAt(e3) + '=';
    } else {
      output += chars.charAt(e1) + chars.charAt(e2) + chars.charAt(e3) + chars.charAt(e4);
    }
  }

  return output;
}

function base64ToArrayBuffer(base64) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  let bufferLength = base64.length * 0.75;
  if (base64.endsWith("==")) bufferLength -= 2;
  else if (base64.endsWith("=")) bufferLength -= 1;

  const arrayBuffer = new ArrayBuffer(bufferLength);
  const bytes = new Uint8Array(arrayBuffer);
  let p = 0;

  for (let i = 0; i < base64.length; i += 4) {
    const encoded1 = chars.indexOf(base64[i]);
    const encoded2 = chars.indexOf(base64[i + 1]);
    const encoded3 = chars.indexOf(base64[i + 2]);
    const encoded4 = chars.indexOf(base64[i + 3]);

    bytes[p++] = (encoded1 << 2) | (encoded2 >> 4);
    if (encoded3 !== 64 && encoded3 !== -1)
      bytes[p++] = ((encoded2 & 15) << 4) | (encoded3 >> 2);
    if (encoded4 !== 64 && encoded4 !== -1)
      bytes[p++] = ((encoded3 & 3) << 6) | encoded4;
  }

  return arrayBuffer;
}

function showLayerNames() {
  const app = require("photoshop").app;
  const allLayers = app.activeDocument.layers;
  const allLayerNames = allLayers.map(layer => layer.name);
  const sortedNames = allLayerNames.sort((a, b) => a < b ? -1 : a > b ? 1 : 0);
  document.getElementById("layers").innerHTML = `
      <ul>${sortedNames.map(name => `<li>${name}</li>`).join("")
    }</ul>`;
}

function onLinkLicenses() {
  const uxp = require('uxp');
  const shell = require('uxp').shell;
  shell.openExternal('https://plugin.bynurro.com/my-account');
}

async function onConnectLicenses() {
  const licenseKey = document.getElementById('input-licenses');
  loginLicenses(licenseKey.dataset.realValue);
}

async function loginLicenses(licenseKey) {
  try {
    const username = 'ck_9ead9c843964526163551498288c10f11ac7984f';
    const password = 'cs_7917a852a671b3399ae4d34e3b44f37a69e890d6';
    const credentials = base64Encode(`${username}:${password}`);
    const response = await fetch(`https://plugin.bynurro.com/wp-json/lmfwc/v2/licenses/${licenseKey}`, {
      method: "GET",
      headers: {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/json'
      }
    });
    const data = await response.json();
    if (data.data.status == 3) {
      document.getElementById('tab-0').style.display = "none";
      document.getElementById('tab-menu').style.display = "flex";
      document.getElementById('tab-1').style.display = "block";
      const localStorage = await loadData();
      await saveData({ ...localStorage, licenseKey: licenseKey });
      showPanel2();
    } else {
      document.getElementById('input-licenses').style.color = '#B32828';
    }
  } catch (error) {
    console.log(error);
  }
}

function changeTab(event, tabName) {
  // Hilangkan semua tab yang aktif
  document.querySelectorAll('.tab').forEach(tab => {
    tab.classList.remove('active');
  });

  // Hilangkan semua konten tab
  document.querySelectorAll('.tab-content').forEach(content => {
    content.style.display = "none";
  });

  // Aktifkan tab yang diklik
  event.currentTarget.classList.add('active');

  // Tampilkan konten tab yang sesuai
  document.getElementById(tabName).style.display = "block";
}

function onAutoBrightness() {
  console.log('tombol auto brightness clicked');
}

// By id
document.getElementById('btn-licenses-get').addEventListener('click', function () {
  onLinkLicenses();
});

document.getElementById('btn-connect-licenses').addEventListener('click', function () {
  onConnectLicenses();
});

document.getElementById('btn-tab-1').addEventListener('click', function (event) {
  changeTab(event, 'tab-1');
});

document.getElementById('btn-tab-2').addEventListener('click', function (event) {
  changeTab(event, 'tab-2');
});

document.getElementById('btn-tab-3').addEventListener('click', function (event) {
  changeTab(event, 'tab-3');
});

// Tab 2
var apiKeyUnsplash = '';
document.getElementById('btn-unsplash-connect').addEventListener('click', function () {
  const key = document.getElementById('input-unsplash-api-key').dataset.realValue;
  apiKeyUnsplash = key;
  connectUnsplash({ key: key });
});

document.getElementById('btn-unsplash-search').addEventListener('click', function () {
  const search = document.getElementById('input-unsplash-search').value;
  connectUnsplash({ key: apiKeyUnsplash, search: search });
});

async function connectUnsplash({ key, search }) {
  try {
    const response = await fetch(`https://api.unsplash.com/search/photos?query=${search}&client_id=${key}`);
    const data = await response.json();

    if (search != null) {
      const limit = response.headers.get("X-Ratelimit-Remaining");
      document.getElementById('limit-unsplash-search').innerText = limit;
    }

    if (data.results.length == 0) document.getElementById('box-unsplash').innerHTML = `<div style="width: 100%; height: 100%; display: flex; justify-content: center; align-items: center"><span>Gambar tidak ditemukan</span></div>`;
    if (data.results.length == 0) return;

    const localStorage = await loadData();
    await saveData({ ...localStorage, unsplashApiKey: apiKeyUnsplash });

    document.getElementById('box-unsplash').innerHTML = "";
    for (var i = 0; i < data.results.length; i++) {
      document.getElementById('box-unsplash').insertAdjacentHTML('beforeend', `<img src="${data.results[i].urls.small}" data-image='${data.results[i].urls.full}' class="img-stock img-unsplace-item">`);
    }

  } catch (error) {
    console.log(error);
  }
}

var imageSelected = null;
document.getElementById('box-unsplash').addEventListener('click', (event) => {
  const imageData = document.getElementsByClassName('img-unsplace-item');
  for (let image of imageData) {
    image.classList.remove('img-stok-selected');
  }
  // cek kalau elemen yang diklik punya class tertentu
  if (event.target.classList.contains('img-unsplace-item')) {
    const data = event.target.dataset.image;
    imageSelected = data;
    if (!event.target.classList.contains('img-stok-selected')) event.target.classList.add('img-stok-selected');
  }
});

document.getElementById('btn-unsplash-insert-canvas').addEventListener('click', function () {
  openImageFromUrl(imageSelected);
});

// Tab 1
document.getElementById('btn-nanobanana-connect').addEventListener("click", function () {
  askGemini({ promptText: 'car', type: 'connect' });
});

document.getElementById('btn-nanobana-generate').addEventListener("click", function () {
  const promptText = document.getElementById('input-nanobanana').value;
  askGemini({ promptText: promptText });
});

async function askGemini({ promptText, type }) {
  // loading
  if (type == 'connect') {
    document.querySelector('#image-nanobanana').innerHTML = `<img src='image/blank-ai-generate.png' alt='loading' class='img-nanobanan'></img>`;
  } else {
    document.getElementById('image-nanobanana').innerHTML = "<img src='gif/Loading.gif' alt='loading' class='img-nanobanan'></img>";
  }
  const img = document.querySelector('#image-nanobanana img');
  setInterval(() => {
    img.style.objectFit = 'contain';
  }, 400);
  const API_KEY = document.getElementById('input-nanobanana-api-key').dataset.realValue;
  const response = await fetch("https://generativelanguage.googleapis.com/v1beta/openai/images/generations", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${API_KEY}` },
    body: JSON.stringify({
      model: "imagen-3.0-generate-002",
      prompt: promptText,
      response_format: "b64_json",
      n: 1,
    }),
  });

  if (response.status == 200 || response.status == 201) {
    if (type == 'connect') {
      document.getElementById('btn-nanobanana-connect').innerText = "Connected";
    } else {
      const data = await response.json();
      document.querySelector('#image-nanobanana').innerHTML = `<img src='data:image/png;base64,${data.data[0].b64_json}' alt='loading' class='img-nanobanan'></img>`;

      const localStorage = await loadData();
      await saveData({ ...localStorage, nanobananaApiKey: API_KEY });
    }
  } else {
    document.querySelector('#image-nanobanana').innerHTML = `<img src='image/blank-ai-generate.png' alt='loading' class='img-nanobanan'></img>`;
    document.getElementById('input-nanobanana-api-key').style.color = '#B32828';
  }

  // hasil teks
  const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  return answer || "No response";
}

document.getElementById('btn-nanobanana-apply').addEventListener("click", function () {
  const img = document.querySelector('#image-nanobanana img');
  const imageDecode = img.getAttribute('src');
  openImageFromBase64(imageDecode);
});

// Tab 3
// Methods
document.getElementById('btn-high-end-retouch').addEventListener('click', onHighEndRetouch);
async function onHighEndRetouch() {
  try {
    const makeLayer = [
      {
        _obj: "copyToLayer",
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "copyToLayer",
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "highPass",
        radius: {
          _unit: "pixelsUnit",
          _value: 2
        },
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "set",
        _target: [
          {
            _ref: "layer",
            _enum: "ordinal",
            _value: "targetEnum"
          }
        ],
        to: {
          _obj: "layer",
          mode: {
            _enum: "blendMode",
            _value: "linearLight"
          }
        },
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "set",
        _target: [
          {
            _ref: "layer",
            _enum: "ordinal",
            _value: "targetEnum"
          }
        ],
        to: {
          _obj: "layer",
          opacity: {
            _unit: "percentUnit",
            _value: 65
          }
        },
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "set",
        _target: [
          {
            _ref: "layer",
            _enum: "ordinal",
            _value: "targetEnum"
          }
        ],
        to: {
          _obj: "layer",
          name: "Skin TEXTURE"
        },
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "make",
        new: {
          _class: "channel"
        },
        at: [
          {
            _ref: "channel",
            _enum: "channel",
            _value: "mask"
          }
        ],
        using: {
          _enum: "userMaskEnabled",
          _value: "revealAll"
        },
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "select",
        _target: [
          {
            _ref: "layer",
            _enum: "ordinal",
            _value: "backwardEnum"
          }
        ],
        makeVisible: false,
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "set",
        _target: [
          {
            _ref: "layer",
            _enum: "ordinal",
            _value: "targetEnum"
          }
        ],
        to: {
          _obj: "layer",
          name: "Skin color"
        },
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "newPlacedLayer",
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "dustAndScratches",
        radius: 40,
        threshold: 0,
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "make",
        _target: [
          {
            _ref: "layer"
          }
        ],
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "fill",
        using: {
          _enum: "fillContents",
          _value: "gray"
        },
        opacity: {
          _unit: "percentUnit",
          _value: 100
        },
        mode: {
          _enum: "blendMode",
          _value: "normal"
        },
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "newPlacedLayer",
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "addNoise",
        distort: {
          _enum: "distort",
          _value: "uniformDistribution"
        },
        noise: {
          _unit: "percentUnit",
          _value: 5
        },
        monochromatic: true,
        $FlRs: 2162094,
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "gaussianBlur",
        radius: {
          _unit: "pixelsUnit",
          _value: 2
        },
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "set",
        _target: [
          {
            _ref: "layer",
            _enum: "ordinal",
            _value: "targetEnum"
          }
        ],
        to: {
          _obj: "layer",
          name: "Smooth texture"
        },
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "set",
        _target: [
          {
            _ref: "layer",
            _enum: "ordinal",
            _value: "targetEnum"
          }
        ],
        to: {
          _obj: "layer",
          mode: {
            _enum: "blendMode",
            _value: "overlay"
          }
        },
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "select",
        _target: [
          {
            _ref: "layer",
            _enum: "ordinal",
            _value: "backwardEnum"
          }
        ],
        selectionModifier: {
          _enum: "selectionModifierType",
          _value: "addToSelection"
        },
        makeVisible: false,
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "make",
        _target: [
          {
            _ref: "layerSection"
          }
        ],
        from: [
          {
            _ref: "layer",
            _enum: "ordinal",
            _value: "targetEnum"
          }
        ],
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "set",
        _target: [
          {
            _ref: "layer",
            _enum: "ordinal",
            _value: "targetEnum"
          }
        ],
        to: {
          _obj: "layer",
          name: "SKIN RETOUCHING - Remove scars"
        },
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "make",
        new: {
          _class: "channel"
        },
        at: [
          {
            _ref: "channel",
            _enum: "channel",
            _value: "mask"
          }
        ],
        using: {
          _enum: "userMaskEnabled",
          _value: "revealAll"
        },
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "fill",
        using: {
          _enum: "fillContents",
          _value: "black"
        },
        opacity: {
          _unit: "percentUnit",
          _value: 100
        },
        mode: {
          _enum: "blendMode",
          _value: "normal"
        },
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "stop",
        message: "BRUSH with white color on the MASK AREA(black) to remove skin scars and blemishes.",
        _options: {
          dialogOptions: "display"
        }
      }
    ];

    const res = await require('photoshop').core.executeAsModal(async () => {
      // gunakan synchronousExecution untuk kestabilan
      return await require('photoshop').action.batchPlay(makeLayer, { synchronousExecution: true });
    }, { commandName: "Test Make Layer" });

    console.log('TEST MAKE LAYER response:', res);
  } catch (err) {
    console.error('TEST MAKE LAYER error:', err);
  }
}

document.getElementById('btn-faded-film-grain').addEventListener('click', onFadedFilmGrain);
async function onFadedFilmGrain() {
  try {
    const makeLayer = [
      {
        _obj: "make",
        _target: [
          {
            _ref: "adjustmentLayer"
          }
        ],
        using: {
          _obj: "adjustmentLayer",
          type: {
            _obj: "photoFilter",
            color: {
              _obj: "labColor",
              luminance: 67.06,
              a: 32,
              b: 120
            },
            density: 25,
            preserveLuminosity: true
          }
        },
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "set",
        _target: [
          {
            _ref: "adjustmentLayer",
            _enum: "ordinal",
            _value: "targetEnum"
          }
        ],
        to: {
          _obj: "photoFilter",
          color: {
            _obj: "HSBColorClass",
            hue: {
              _unit: "angleUnit",
              _value: 0
            },
            saturation: 89.01960784313725,
            brightness: 91.76470588235294
          },
          density: 46
        },
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "select",
        _target: [
          {
            _ref: "channel",
            _enum: "channel",
            _value: "RGB"
          }
        ],
        makeVisible: false,
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "set",
        _target: [
          {
            _ref: "layer",
            _enum: "ordinal",
            _value: "targetEnum"
          }
        ],
        to: {
          _obj: "layer",
          name: "Adjust Blush"
        },
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "select",
        _target: [
          {
            _ref: "channel",
            _enum: "channel",
            _value: "mask"
          }
        ],
        makeVisible: false,
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "invert",
        _options: {
          dialogOptions: "dontDisplay"
        }
      },
      {
        _obj: "select",
        _target: [
          {
            _ref: "tool",
            _id: "paintbrushTool"
          }
        ],
        _options: {
          dialogOptions: "dontDisplay"
        }
      }
    ];

    const res = await require('photoshop').core.executeAsModal(async () => {
      // gunakan synchronousExecution untuk kestabilan
      return await require('photoshop').action.batchPlay(makeLayer, { synchronousExecution: true });
    }, { commandName: "Test Make Layer" });

    console.log('TEST MAKE LAYER response:', res);
  } catch (err) {
    console.error('TEST MAKE LAYER error:', err);
  }
}