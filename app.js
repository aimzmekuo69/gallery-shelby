async function uploadFile() {
  const fileInput = document.getElementById("fileInput");
  const file = fileInput.files[0];

  if (!file) {
    alert("❌ Pilih file terlebih dahulu");
    return;
  }

  try {
    // konversi ke base64
    const buffer = await file.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    let binary = "";
    bytes.forEach(b => binary += String.fromCharCode(b));
    const base64 = btoa(binary);

    // kirim ke Shelby
    const res = await fetch("https://api.shelbynet.shelby.xyz/shelby/upload", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        blobName: `gallery/${Date.now()}-${file.name}`,
        blobData: base64
      })
    });

    if (!res.ok) {
      throw new Error("Upload gagal (HTTP " + res.status + ")");
    }

    alert("✅ Upload berhasil ke Shelby!");
    fileInput.value = "";

  } catch (err) {
    console.error(err);
    alert("❌ Upload gagal, cek Console (F12)");
  }
}
