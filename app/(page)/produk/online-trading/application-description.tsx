import pacificOnlineTrading from "../../../../public/asset/img/pacific-online-trading.jpg";

export default function ApplicationDesc() {
  return (
    <>
      <div className="space-y-2">
        <div className="text-base font-semibold">Pacific Online</div>
        <img src={pacificOnlineTrading.src} alt="" />
      </div>
      <div className="bg-gray-100 p-2 rounded text-justify">
        <span className="font-semibold text-red-700">Pacific Online</span>{" "}
        adalah sistem perdagangan efek berbasis web dimana nasabah dapat
        memasukkan sendiri order beli atau jual tanpa melalui perantara (sales
        atau dealer). Efek yang dimaksud disini adalah saham dan derivatifnya
        (warrant, right). Order nasabah tersebut secara otomatis dan real-time
        akan diteruskan dari web ke sistem remote trading yang terkoneksi
        langsung ke mesin perdagangan Bursa Efek Indonesia, yaitu Jakarta
        Automated Trading System (JATS). Sistem{" "}
        <span className="font-semibold text-red-700">Pacific Online</span> ini
        berbasis web (web-based application), sehingga nasabah hanya perlu
        menggunakan browser yang telah tersedia di komputer, seperti Internet
        Explorer, Mozilla Firefox, Safari atau Google Chrome.
      </div>
    </>
  );
}
