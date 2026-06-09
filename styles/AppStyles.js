import { StyleSheet } from 'react-native';

export default StyleSheet.create({

  /* =========================
     LAYOUT
  ========================= */
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9', // softer than gray
    paddingHorizontal: 15,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  /* =========================
     HEADER (iOS STYLE)
  ========================= */
  header: {
    marginTop: 50,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  location: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
    letterSpacing: 0.3,
  },

  bell: {
    fontSize: 22,
  },

  /* =========================
     WEATHER CARD (PREMIUM)
  ========================= */
  weatherCard: {
    borderRadius: 28,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },

  weatherTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    opacity: 0.9,
  },

  temp: {
    color: '#FFFFFF',
    fontSize: 54,
    fontWeight: '800',
    letterSpacing: -1,
  },

  status: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },

  feels: {
    color: '#E0F2FE',
    marginTop: 5,
    fontSize: 12,
  },

  weatherImage: {
    width: 110,
    height: 110,
  },

  /* =========================
     GRID (CARDS)
  ========================= */
  grid: {
    marginTop: 15,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  infoCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 15,
    marginBottom: 12,

    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  infoIcon: {
    fontSize: 24,
  },

  infoLabel: {
    marginTop: 5,
    color: '#64748B',
    fontSize: 12,
  },

  infoValue: {
    marginTop: 5,
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },

  /* =========================
     SECTION
  ========================= */
  sectionTitle: {
    marginTop: 10,
    marginBottom: 10,
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },

  /* =========================
     HOUR CARD (iOS STYLE)
  ========================= */
  hourCard: {
    width: 82,
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 16,
    alignItems: 'center',
    marginRight: 10,

    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },

  hourIcon: {
    fontSize: 22,
    marginVertical: 5,
  },

  /* =========================
     TIP CARD (SOFT GREEN)
  ========================= */
  tipCard: {
    marginTop: 15,
    backgroundColor: '#ECFDF5',
    padding: 18,
    borderRadius: 20,
    borderLeftWidth: 5,
    borderLeftColor: '#10B981',
  },

  tipTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#10B981',
  },

  tipText: {
    marginTop: 8,
    color: '#334155',
    lineHeight: 22,
  },

  /* =========================
     DETAIL CARD
  ========================= */
  detailCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,

    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },

  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 10,

    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  cityCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 15,
    marginBottom: 12,

    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },

  /* =========================
     FORECAST
  ========================= */
  forecastRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  dayText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
  },

  forecastTemp: {
    fontSize: 16,
    fontWeight: '700',
  },

  /* =========================
     SEARCH
  ========================= */
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,

    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  searchResult: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,

    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  searchText: {
    fontSize: 16,
    fontWeight: '600',
  },

  /* =========================
     PROFILE (PREMIUM CARD)
  ========================= */
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    padding: 25,
    alignItems: 'center',
    marginBottom: 20,

    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },

  avatarLarge: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },

  profileName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
  },

  profileEmail: {
    color: '#64748B',
    marginTop: 5,
  },

  settingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },

  settingText: {
    fontSize: 15,
    color: '#0F172A',
    fontWeight: '600',
  },
});