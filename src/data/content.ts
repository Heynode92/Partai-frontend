import type { LucideIcon } from 'lucide-react';
import { BriefcaseBusiness, GraduationCap, HeartPulse, Leaf, Scale, Users } from 'lucide-react';
export type Program={slug:string;title:string;category:string;summary:string;icon:LucideIcon;focus:string[]};
export const programs:Program[]=[
{slug:'ekonomi-inklusif',title:'Ekonomi Inklusif',category:'EKONOMI',summary:'Mendorong peluang usaha yang lebih merata dan akses ekonomi yang berkeadilan.',icon:BriefcaseBusiness,focus:['Pemberdayaan UMKM','Peluang kerja','Ekonomi daerah']},
{slug:'pendidikan-berkualitas',title:'Pendidikan Berkualitas',category:'PENDIDIKAN',summary:'Memperluas akses pembelajaran dan meningkatkan kualitas sumber daya manusia.',icon:GraduationCap,focus:['Akses pendidikan','Kualitas pengajar','Literasi digital']},
{slug:'kesehatan-untuk-semua',title:'Kesehatan untuk Semua',category:'KESEHATAN',summary:'Menguatkan layanan kesehatan yang terjangkau, aman, dan mudah diakses.',icon:HeartPulse,focus:['Layanan primer','Kesehatan keluarga','Pencegahan penyakit']},
{slug:'lingkungan-berkelanjutan',title:'Lingkungan Berkelanjutan',category:'LINGKUNGAN',summary:'Menjaga keseimbangan pembangunan dengan kelestarian lingkungan hidup.',icon:Leaf,focus:['Pengelolaan sampah','Ketahanan iklim','Ruang hijau']},
{slug:'tata-kelola-terbuka',title:'Tata Kelola Terbuka',category:'TATA KELOLA',summary:'Menghadirkan pengambilan keputusan yang transparan dan akuntabel.',icon:Scale,focus:['Akuntabilitas publik','Pelaporan terbuka','Etika organisasi']},
{slug:'penguatan-masyarakat',title:'Penguatan Masyarakat',category:'SOSIAL',summary:'Membuka ruang partisipasi bagi komunitas dan berbagai kelompok masyarakat.',icon:Users,focus:['Pemberdayaan komunitas','Partisipasi publik','Dialog masyarakat']}
];
