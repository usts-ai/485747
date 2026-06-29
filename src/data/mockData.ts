export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  change: number;
  trend: 'up' | 'down';
  color: string;
}

export interface BookingPoint {
  month: string;
  reservations: number;
  annulations: number;
}

export interface RevenuePoint {
  month: string;
  montant: number;
}

export interface RecentBooking {
  id: string;
  client: string;
  service: string;
  date: string;
  heure: string;
  statut: 'confirmee' | 'en_attente' | 'annulee';
  montant: number;
  image: string;
}

export interface EventItem {
  id: string;
  titre: string;
  date: string;
  participants: number;
  capacite: number;
  image: string;
  statut: 'actif' | 'complet' | 'brouillon';
}

export interface AvailabilitySlot {
  id: string;
  nom: string;
  type: string;
  disponibles: number;
  total: number;
  image: string;
}

export const stats: StatItem[] = [
  {
    id: 'reservations',
    label: 'Reservations du jour',
    value: 247,
    change: 18.4,
    trend: 'up',
    color: '#007BFF',
  },
  {
    id: 'revenus',
    label: 'Revenus mensuels',
    value: 42850,
    prefix: '',
    suffix: ' €',
    change: 12.7,
    trend: 'up',
    color: '#40E0D0',
  },
  {
    id: 'evenements',
    label: 'Evenements actifs',
    value: 34,
    change: 5.2,
    trend: 'up',
    color: '#7B1FA2',
  },
  {
    id: 'taux',
    label: 'Taux de remplissage',
    value: 87,
    suffix: '%',
    change: 3.1,
    trend: 'up',
    color: '#00C9FF',
  },
];

export const bookingData: BookingPoint[] = [
  { month: 'Jan', reservations: 420, annulations: 38 },
  { month: 'Fev', reservations: 510, annulations: 42 },
  { month: 'Mar', reservations: 680, annulations: 55 },
  { month: 'Avr', reservations: 590, annulations: 48 },
  { month: 'Mai', reservations: 820, annulations: 61 },
  { month: 'Jun', reservations: 940, annulations: 52 },
  { month: 'Jul', reservations: 1100, annulations: 70 },
];

export const revenueData: RevenuePoint[] = [
  { month: 'Jan', montant: 28500 },
  { month: 'Fev', montant: 31200 },
  { month: 'Mar', montant: 35800 },
  { month: 'Avr', montant: 33100 },
  { month: 'Mai', montant: 40200 },
  { month: 'Jun', montant: 42850 },
];

export const recentBookings: RecentBooking[] = [
  {
    id: 'BK-2847',
    client: 'Marie Dupont',
    service: 'Atelier cuisine mediterraneenne',
    date: '29 Jun 2026',
    heure: '14:30',
    statut: 'confirmee',
    montant: 89,
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=200&h=200&fit=crop',
  },
  {
    id: 'BK-2846',
    client: 'Thomas Martin',
    service: 'Excursion kayak cote sauvage',
    date: '29 Jun 2026',
    heure: '09:00',
    statut: 'en_attente',
    montant: 145,
    image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=200&h=200&fit=crop',
  },
  {
    id: 'BK-2845',
    client: 'Sophie Bernard',
    service: 'Conference innovation digitale',
    date: '28 Jun 2026',
    heure: '18:00',
    statut: 'confirmee',
    montant: 35,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=200&h=200&fit=crop',
  },
  {
    id: 'BK-2844',
    client: 'Lucas Petit',
    service: 'Massage bien-etre premium',
    date: '28 Jun 2026',
    heure: '11:15',
    statut: 'annulee',
    montant: 120,
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=200&h=200&fit=crop',
  },
  {
    id: 'BK-2843',
    client: 'Emma Rousseau',
    service: 'Visite guidee patrimoine',
    date: '27 Jun 2026',
    heure: '16:00',
    statut: 'confirmee',
    montant: 55,
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=200&h=200&fit=crop',
  },
];

export const events: EventItem[] = [
  {
    id: 'EV-101',
    titre: 'Festival gastronomique ete',
    date: '15 Jul 2026',
    participants: 342,
    capacite: 500,
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=250&fit=crop',
    statut: 'actif',
  },
  {
    id: 'EV-102',
    titre: 'Marathon urbain nocturne',
    date: '22 Jul 2026',
    participants: 1200,
    capacite: 1200,
    image: 'https://images.unsplash.com/photo-1452626212853-811145589252?w=400&h=250&fit=crop',
    statut: 'complet',
  },
  {
    id: 'EV-103',
    titre: 'Atelier photo nature',
    date: '05 Aou 2026',
    participants: 18,
    capacite: 25,
    image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=400&h=250&fit=crop',
    statut: 'actif',
  },
];

export const availabilitySlots: AvailabilitySlot[] = [
  {
    id: 'SL-01',
    nom: 'Spa & Bien-etre',
    type: 'Service',
    disponibles: 8,
    total: 12,
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=200&h=200&fit=crop',
  },
  {
    id: 'SL-02',
    nom: 'Location velos electriques',
    type: 'Produit',
    disponibles: 22,
    total: 30,
    image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=200&h=200&fit=crop',
  },
  {
    id: 'SL-03',
    nom: 'Cours de yoga en plein air',
    type: 'Activite',
    disponibles: 3,
    total: 20,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=200&h=200&fit=crop',
  },
  {
    id: 'SL-04',
    nom: 'Salles de conference',
    type: 'Evenement',
    disponibles: 5,
    total: 8,
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=200&h=200&fit=crop',
  },
];

export const navSections = [
  { id: 'overview', label: 'Vue generale' },
  { id: 'bookings', label: 'Reservations' },
  { id: 'events', label: 'Evenements' },
  { id: 'analytics', label: 'Analytiques' },
];

export const statutLabels: Record<RecentBooking['statut'], string> = {
  confirmee: 'Confirmee',
  en_attente: 'En attente',
  annulee: 'Annulee',
};

export const statutColors: Record<RecentBooking['statut'], string> = {
  confirmee: '#4CAF50',
  en_attente: '#FFA500',
  annulee: '#FF5252',
};

export const eventStatutLabels: Record<EventItem['statut'], string> = {
  actif: 'Actif',
  complet: 'Complet',
  brouillon: 'Brouillon',
};
