// Jembatan supaya tombol Save/Export (yang aslinya pakai FileSaver.js untuk
// download di browser) tetap berfungsi ketika app ini dibungkus jadi APK
// lewat Capacitor. WebView di dalam APK tidak otomatis menangani download
// blob seperti browser biasa, jadi di sini kita alihkan ke plugin native
// Filesystem + Share supaya muncul dialog "Simpan ke..." yang sebenarnya.
(function () {
  function isNativeApp() {
    return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  }

  if (!isNativeApp()) {
    // Bukan APK (misal dibuka lewat browser biasa) -> biarkan FileSaver.js asli yang bekerja.
    return;
  }

  var originalSaveAs = window.saveAs;

  window.saveAs = function (blob, filename) {
    filename = filename || "download.dat";
    var reader = new FileReader();
    reader.onloadend = function () {
      saveViaCapacitor(reader.result, filename, blob);
    };
    reader.onerror = function () {
      alert("Gagal membaca file sebelum disimpan.");
      if (originalSaveAs) originalSaveAs(blob, filename);
    };
    reader.readAsDataURL(blob);
  };

  function saveViaCapacitor(dataUrl, filename, blob) {
    try {
      var base64 = dataUrl.substring(dataUrl.indexOf(",") + 1);
      var Filesystem = window.Capacitor.Plugins.Filesystem;
      var Share = window.Capacitor.Plugins.Share;

      Filesystem.writeFile({
        path: filename,
        data: base64,
        directory: "DOCUMENTS",
        recursive: true,
      })
        .then(function (result) {
          if (Share && Share.share) {
            Share.share({
              title: filename,
              url: result.uri,
            }).catch(function () {
              // Pengguna menutup menu share tanpa memilih apa pun -> tidak masalah,
              // file tetap sudah tersimpan di folder Documents aplikasi.
              alert("File tersimpan: " + filename + "\n(Lokasi: Documents aplikasi. Tap lagi lalu pilih 'Bagikan' untuk memindahkannya ke folder Terraria.)");
            });
          } else {
            alert("File tersimpan di: " + result.uri);
          }
        })
        .catch(function (err) {
          alert("Gagal menyimpan file: " + (err && err.message ? err.message : err));
          if (originalSaveAs) originalSaveAs(blob, filename);
        });
    } catch (err) {
      alert("Gagal menyimpan file: " + (err && err.message ? err.message : err));
      if (originalSaveAs) originalSaveAs(blob, filename);
    }
  }
})();
