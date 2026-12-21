import { sources } from './publications';

type OfficerRole = 'Ketua' | 'Sekretaris' | 'Bendahara';

type Person = {
  slug: string;
  name: string;
  role: string;
  officerRole?: OfficerRole;
  summary: string;
  sourceUrl: string;
  sourceLabel: string;
};

export const officerRecordDate =
  'Berdasarkan keputusan 26 Agustus 2024 yang tercatat di KPU. Jabatan saat ini dapat berbeda.';

export const people: readonly Person[] = [
  {
    slug: 'muhaimin-iskandar',
    name: 'Abdul Muhaimin Iskandar',
    role: 'Ketua · Catatan KPU 2024',
    officerRole: 'Ketua',
    summary: 'Tercatat sebagai ketua PKB dalam keputusan kepengurusan bertanggal 26 Agustus 2024.',
    sourceUrl: sources.commission,
    sourceLabel: 'Portal KPU',
  },
  {
    slug: 'hasanuddin-wahid',
    name: 'Muh. Hassanudin Wahid',
    role: 'Sekretaris · Catatan KPU 2024',
    officerRole: 'Sekretaris',
    summary: 'Tercatat sebagai sekretaris PKB dalam keputusan kepengurusan bertanggal 26 Agustus 2024.',
    sourceUrl: sources.commission,
    sourceLabel: 'Portal KPU',
  },
  {
    slug: 'bambang-susanto',
    name: 'Bambang Susanto',
    role: 'Bendahara · Catatan KPU 2024',
    officerRole: 'Bendahara',
    summary: 'Tercatat sebagai bendahara PKB dalam keputusan kepengurusan bertanggal 26 Agustus 2024.',
    sourceUrl: sources.commission,
    sourceLabel: 'Portal KPU',
  },
  {
    slug: 'abdurrahman-wahid',
    name: 'Abdurrahman Wahid',
    role: 'Deklarator PKB',
    summary: 'Dikenal sebagai Gus Dur, ia ikut menginisiasi pembentukan PKB. Partai ini dideklarasikan di Jakarta pada 23 Juli 1998.',
    sourceUrl: sources.history,
    sourceLabel: 'Sejarah pendirian PKB',
  },
  {
    slug: 'ida-fauziyah',
    name: 'Ida Fauziyah',
    role: 'Menteri Ketenagakerjaan 2019–2024',
    summary: 'Profil DPR RI mencatat Ida Fauziyah berasal dari Fraksi PKB dan pernah menjabat sebagai Menteri Ketenagakerjaan pada 2019–2024.',
    sourceUrl: 'https://www.dpr.go.id/tentang-dpr/informasi-anggota-dewan/detail-anggota/DR-HJ-IDA-FAUZIYAH-M-SI-76',
    sourceLabel: 'Profil DPR RI',
  },
];
