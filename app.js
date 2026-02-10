async function uploadFile() {
  const file = document.getElementById("fileInput").files[0];
  if (!file) {
    alert("Pilih file dulu");
    return;
  }

  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);

  let binary = "";
  bytes.forEach(b => binary += String.fromCharCode(b));
  const base64 = btoa(binary);

  await fetch(${SHELBY_RPC}/upload, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      blobName: file.name,
      blobData: base64
    })
  });

  alert("Upload berhasil");
  loadGallery();
}

async function loadGallery() {
  const res = await fetch(${SHELBY_RPC}/list);
  const files = await res.json();

  const gallery = document.getElementById("gallery");
  gallery.innerHTML = "";

  files.forEach(name => {
    const img = document.createElement("img");
    img.src = ${SHELBY_RPC}/download?blobName=;
    gallery.appendChild(img);
  });
}

loadGallery();
