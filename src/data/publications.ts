export const sources = {
  history: "https://pkb.id/page/sejarah-pendirian/",
  commission: "https://infopemilu.kpu.go.id/Pemilu/2024/Detail_parpol/detail_parpol/8",
  vision: "https://m.pkb.id/page/visi-misi/",
  party: "https://pkb.id/",
  eastJava: "https://infopemilu.kpu.go.id/Pemilu/2024/Prov_pemutakhiran_parpol/Prov_parpol/8/35",
  eastNusaTenggara: "https://infopemilu.kpu.go.id/Pemilu/2024/Prov_pemutakhiran_parpol/Prov_parpol/8/53",
  southKalimantan: "https://infopemilu.kpu.go.id/Pemilu/2024/Prov_pemutakhiran_parpol/Prov_parpol/8/63",
  statutes: "https://pkb.id/files/pdf/Buku_ADART_PKB_2024.pdf",
  manifesto: "https://pkb.id/files/download/buku-manifesto.pdf"
};

export const secretariat = {
  address: "Jalan Raden Saleh No. 9, Kenari, Senen, Jakarta Pusat.",
  email: "dpp@pkb.id",
  phone: "(021) 3145328",
  phoneUri: "+62213145328"
} as const;

export const publications = {
  profile: {
    tag: "SEJARAH",
    title: "Partai Kebangkitan Bangsa",
    description: "Riwayat pendirian dan identitas organisasi.",
    entries: [
      {
        title: "23 Juli 1998",
        body: "PKB dideklarasikan di Jakarta pada masa Reformasi. Pembentukannya melibatkan sejumlah tokoh Nahdlatul Ulama, termasuk Abdurrahman Wahid.",
        url: sources.history,
        label: "Sejarah pendirian"
      },
      {
        title: "Identitas organisasi",
        body: "PKB merupakan partai politik Indonesia. Akta notaris tercatat pada 29 Januari 1999 dan Berita Negara pada 26 Februari 1999.",
        url: sources.commission,
        label: "Profil KPU"
      }
    ]
  },
  vision: {
    tag: "DOKUMEN ORGANISASI",
    title: "Visi dan misi PKB",
    description: "Ringkasan visi dan misi sebagaimana dipublikasikan oleh PKB.",
    entries: [
      {
        title: "Visi",
        body: "Tujuan yang dinyatakan mencakup cita-cita kemerdekaan, kesejahteraan masyarakat dan sistem politik demokratis yang beretika.",
        url: sources.vision,
        label: "Naskah visi"
      },
      {
        title: "Misi",
        body: "Bidang yang disebutkan meliputi ekonomi, hukum, sosial budaya, pendidikan dan pertahanan.",
        url: sources.vision,
        label: "Naskah misi"
      }
    ]
  },
  news: {
    tag: "PUBLIKASI",
    title: "Berita dan informasi",
    description: "Akses publikasi melalui sumber resmi.",
    entries: [
      {
        title: "Publikasi PKB",
        body: "Berita organisasi tersedia di situs PKB.",
        url: sources.party,
        label: "Buka publikasi"
      },
      {
        title: "Informasi kepemiluan",
        body: "Data dan dokumen partai tersedia pada portal KPU.",
        url: sources.commission,
        label: "Buka portal"
      }
    ]
  },
  regions: {
    tag: "WILAYAH",
    title: "Kepengurusan daerah",
    description: "Direktori berdasarkan publikasi KPU.",
    entries: [
      {
        title: "Jawa Timur",
        body: "Data sekretariat dan kepengurusan provinsi.",
        url: sources.eastJava,
        label: "Data wilayah"
      },
      {
        title: "Nusa Tenggara Timur",
        body: "Data sekretariat dan kepengurusan provinsi.",
        url: sources.eastNusaTenggara,
        label: "Data wilayah"
      },
      {
        title: "Kalimantan Selatan",
        body: "Data sekretariat dan kepengurusan provinsi.",
        url: sources.southKalimantan,
        label: "Data wilayah"
      },
      {
        title: "Direktori nasional",
        body: "Informasi wilayah lainnya dapat ditelusuri melalui KPU.",
        url: sources.commission,
        label: "Portal KPU"
      }
    ]
  },
  events: {
    tag: "AGENDA",
    title: "Agenda organisasi",
    description: "Rujukan kegiatan organisasi.",
    entries: [
      {
        title: "Informasi kegiatan",
        body: "Jadwal mendatang belum terverifikasi di portal ini.",
        url: sources.party,
        label: "Periksa publikasi PKB"
      }
    ]
  },
  transparency: {
    tag: "AKUNTABILITAS",
    title: "Transparansi",
    description: "Dokumen dan data publik yang tersedia.",
    entries: [
      {
        title: "Legalitas dan kepengurusan",
        body: "KPU memuat data akta, keputusan kepengurusan dan sekretariat.",
        url: sources.commission,
        label: "Data publik"
      },
      {
        title: "Laporan keuangan",
        body: "Laporan keuangan belum terverifikasi di portal ini.",
        url: sources.commission,
        label: "Rujukan KPU"
      }
    ]
  },
  documents: {
    tag: "ARSIP",
    title: "Pusat dokumen",
    description: "Dokumen organisasi dari sumber resmi.",
    entries: [
      {
        title: "AD/ART 2024",
        body: "Anggaran dasar dan anggaran rumah tangga hasil Muktamar Bali 2024.",
        url: sources.statutes,
        label: "Buka PDF"
      },
      {
        title: "Manifesto",
        body: "Dokumen manifesto Partai Kebangkitan Bangsa.",
        url: sources.manifesto,
        label: "Buka PDF"
      }
    ]
  },
  membership: {
    tag: "INFORMASI",
    title: "Keanggotaan",
    description: "Informasi administratif keanggotaan.",
    entries: [
      {
        title: "Ketentuan organisasi",
        body: "Ketentuan keanggotaan dapat ditinjau melalui AD/ART. Portal ini tidak menerima pendaftaran.",
        url: sources.statutes,
        label: "Baca AD/ART"
      }
    ]
  },
  aspirations: {
    tag: "INFORMASI PUBLIK",
    title: "Aspirasi masyarakat",
    description: "Informasi kanal komunikasi.",
    entries: [
      {
        title: "Sekretariat pusat",
        body: "Informasi kontak organisasi tercatat pada portal KPU. Pengiriman aspirasi belum tersedia di situs ini.",
        url: sources.commission,
        label: "Informasi kontak"
      }
    ]
  },
  contact: {
    tag: "SEKRETARIAT",
    title: "Kontak organisasi",
    description: "Informasi sekretariat pusat berdasarkan data KPU.",
    entries: [
      {
        title: "Alamat",
        body: secretariat.address,
        url: sources.commission,
        label: "Verifikasi alamat"
      },
      {
        title: "Kontak publik",
        body: `Email: ${secretariat.email}. Telepon: ${secretariat.phone}.`,
        url: sources.commission,
        label: "Verifikasi kontak"
      }
    ]
  }
};
