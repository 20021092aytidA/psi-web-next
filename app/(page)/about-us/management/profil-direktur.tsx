import MainTitle from "@/app/components/title/main-title";

export default function ProfilDirektur() {
  return (
    <div className="space-y-2">
      <MainTitle mainTitle="Profil Direksi" />
      <div className="grid grid-cols-2 gap-2">
        <div className="col-span-2 lg:col-span-1 bg-white rounded p-4 space-y-2">
          <div className="flex justify-between items-center">
            <div className="text-base font-semibold">Edy S.</div>
            <div className="underline">Direktur Utama</div>
          </div>
          <div className="bg-gray-100 p-2 rounded">
            Direktur Utama PT Pacific Sekuritas Indonesia, Warga Negara
            Indonesia. Memiliki ijin perorangan dari OJK sebagai Wakil Penjamin
            Emisi Efek. Karir beliau dimulai sebagai direktur di perseroan pada
            tahun 2003 dan kemudian di angkat menjadi direktur utama sejak tahun
            2009.
          </div>
        </div>
        <div className="col-span-2 lg:col-span-1 bg-white rounded p-4 space-y-2">
          <div className="flex justify-between items-center">
            <div className="text-base font-semibold">Kusmanan R.</div>
            <div className="underline">Direktur</div>
          </div>
          <div className="bg-gray-100 p-2 rounded">
            Direktur PT Pacific Sekuritas Indonesia, Warga Negara Indonesia.
            Memiliki ijin perorangan dari OJK sebagai Wakil Perantara Pedagang
            Efek. karir beliau di mulai dari Accounting Manager di perseroan dan
            pada tahun 2009 hingga sekarang menjabat sebagai Direktur.
          </div>
        </div>
      </div>
    </div>
  );
}
