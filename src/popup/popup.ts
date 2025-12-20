/**
 * Popup script for managing favorites and theme
 */

import {
  getFavorites,
  addFavorite,
  removeFavorite,
  getThemePreference,
  setThemePreference,
  type League,
} from '../utils/storage';

// All available leagues
const ALL_LEAGUES: League[] = [
  // National - Men
  {
    id: '18263',
    name: 'SHL',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/18263',
    category: 'men',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18266',
    name: 'HockeyAllsvenskan',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18266',
    category: 'men',
    tier: 2,
    addedAt: 0,
  },
  {
    id: '18264',
    name: 'Hockeyettan',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/18264',
    category: 'men',
    tier: 3,
    addedAt: 0,
  },
  {
    id: '19313',
    name: 'Svenska Universitetshockeyligan',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19313',
    category: 'men',
    tier: 3,
    addedAt: 0,
  },
  {
    id: '19767',
    name: 'Svenska Cupen U20',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19767',
    category: 'men',
    tier: 3,
    addedAt: 0,
  },
  {
    id: '18269',
    name: 'U20 Nationell',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18269',
    category: 'men',
    tier: 3,
    addedAt: 0,
  },
  {
    id: '19937',
    name: 'U18 Nationell',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19937',
    category: 'men',
    tier: 3,
    addedAt: 0,
  },
  {
    id: '17795',
    name: 'U16 SM-slutspel',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/17795',
    category: 'men',
    tier: 3,
    addedAt: 0,
  },
  {
    id: '18400',
    name: 'TV-pucken Pojkar',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18400',
    category: 'men',
    tier: 3,
    addedAt: 0,
  },
  // National - Women
  {
    id: '18267',
    name: 'SDHL',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18267',
    category: 'women',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '17951',
    name: 'U19 Nationell',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/17951',
    category: 'women',
    tier: 2,
    addedAt: 0,
  },
  {
    id: '19820',
    name: 'Hockeyallsvenskan Dam',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19820',
    category: 'women',
    tier: 2,
    addedAt: 0,
  },
  {
    id: '18521',
    name: 'TV-pucken Flickor',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18521',
    category: 'women',
    tier: 3,
    addedAt: 0,
  },
  // Tournaments - Men
  {
    id: '18553',
    name: 'Preseason Games Herr',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18553',
    category: 'tournament',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18294',
    name: 'Preseason Games HockeyEttan',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18294',
    category: 'tournament',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18300',
    name: 'Preseason Games U20',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18300',
    category: 'tournament',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18326',
    name: 'Camps',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18326',
    category: 'tournament',
    tier: 1,
    addedAt: 0,
  },
  // Tournaments - Women
  {
    id: '18296',
    name: 'Preseason Games Dam',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18296',
    category: 'tournament',
    tier: 1,
    addedAt: 0,
  },
  // International - National Teams (Men)
  {
    id: '10318',
    name: 'Tre Kronor',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/10318',
    category: 'international',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '15464',
    name: 'U20 (Men)',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/15464',
    category: 'international',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19392',
    name: 'U18 (Men)',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19392',
    category: 'international',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '14475',
    name: 'U19 (Men)',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/14475',
    category: 'international',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '13443',
    name: 'U17 (Men)',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/13443',
    category: 'international',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '17760',
    name: 'U16 (Men)',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/17760',
    category: 'international',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '17620',
    name: 'Tre Kronor Legends',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/17620',
    category: 'international',
    tier: 1,
    addedAt: 0,
  },
  // International - National Teams (Women)
  {
    id: '19845',
    name: 'U18 (Women)',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19845',
    category: 'international',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '11358',
    name: 'Damkronorna',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/11358',
    category: 'international',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '15940',
    name: 'U16 (Women)',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/15940',
    category: 'international',
    tier: 1,
    addedAt: 0,
  },
  // Region Syd
  {
    id: '19903',
    name: 'Region Syd - HockeyTvåan',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19903',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18419',
    name: 'Region Syd - Preseason',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18419',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19917',
    name: 'Region Syd - HockeyTrean',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19917',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '15951',
    name: 'Region Syd - Kval U20 Div 1',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/15951',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19887',
    name: 'Region Syd - U20 Div 1',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19887',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '20051',
    name: 'Region Syd - U20 Regional',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/20051',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '17875',
    name: 'Region Syd - U18 Div 1',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/17875',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19101',
    name: 'Region Syd - U18 Div 2',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19101',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '20050',
    name: 'Region Syd - U18 Regional',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/20050',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '20057',
    name: 'Region Syd - U16 Regional',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/20057',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19540',
    name: 'Region Syd - U16',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/19540',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '17742',
    name: 'Region Syd - U16 SM-kval',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/17742',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '17912',
    name: 'Region Syd - Distriktslag',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/17912',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18911',
    name: 'Region Syd - Blekinge',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18911',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19308',
    name: 'Region Syd - Bohuslän-Dals',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/19308',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19536',
    name: 'Region Syd - Göteborg',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19536',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18854',
    name: 'Region Syd - Skåne',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18854',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18984',
    name: 'Region Syd - Småland',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18984',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19371',
    name: 'Region Syd - Västergötland',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/19371',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18526',
    name: 'Region Syd - Östergötland',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18526',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18614',
    name: 'Region Syd - NDHL DamEttan Södra',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18614',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '14101',
    name: 'Region Syd - DamTvåan',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/14101',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '15703',
    name: 'Region Syd - Distriktslag (Women)',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/15703',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19742',
    name: 'Region Syd - U19 Regional',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19742',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  // Region Väst
  {
    id: '18428',
    name: 'Region Väst - HockeyTvåan',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/18428',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18532',
    name: 'Region Väst - HockeyTrean',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18532',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '13643',
    name: 'Region Väst - Preseason Games Senior',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/13643',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18868',
    name: 'Region Väst - U20 Div 1',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/18868',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18323',
    name: 'Region Väst - U20 Regional',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18323',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '16060',
    name: 'Region Väst - U20 Super Challenge',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/16060',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18887',
    name: 'Region Väst - U18 Div 1',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18887',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19975',
    name: 'Region Väst - U18 Regional',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19975',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18399',
    name: 'Region Väst - Distriktslag',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18399',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18325',
    name: 'Region Väst - U16 Regional',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18325',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19330',
    name: 'Region Väst - Dalarna',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/19330',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18378',
    name: 'Region Väst - Gästrikland',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18378',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19098',
    name: 'Region Väst - Hälsingland',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/19098',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18412',
    name: 'Region Väst - Värmland',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18412',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19801',
    name: 'Region Väst - Västmanland',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/19801',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19305',
    name: 'Region Väst - Örebro',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/19305',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18287',
    name: 'Region Väst - NDHL DamEttan Västra',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18287',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18411',
    name: 'Region Väst - U19 Regional',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18411',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18284',
    name: 'Region Väst - F16',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/18284',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18398',
    name: 'Region Väst - Distriktslag (Women)',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18398',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  // Region Öst
  {
    id: '18818',
    name: 'Region Öst - HockeyTvåan',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/18818',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18696',
    name: 'Region Öst - Preseason',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18696',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19859',
    name: 'Region Öst - HockeyTrean',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19859',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19223',
    name: 'Region Öst - HockeyFyran',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19223',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18734',
    name: 'Region Öst - Landskamper Paraishockey',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18734',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19864',
    name: 'Region Öst - U20 Div 1',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19864',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19863',
    name: 'Region Öst - U20 Regional',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19863',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '20009',
    name: 'Region Öst - U18 Div 1',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/20009',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '20014',
    name: 'Region Öst - U18 Regional',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/20014',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '17794',
    name: 'Region Öst - U16',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/17794',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '10600',
    name: 'Region Öst - Distriktslag',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/10600',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19191',
    name: 'Region Öst - Gotland',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/19191',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18699',
    name: 'Region Öst - Stockholm',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18699',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18921',
    name: 'Region Öst - Södermanland',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18921',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18446',
    name: 'Region Öst - Uppland',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18446',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19935',
    name: 'Region Öst - NDHL DamEttan Östra',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19935',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19289',
    name: 'Region Öst - DamTvåan',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19289',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18612',
    name: 'Region Öst - Preseason',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18612',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18726',
    name: 'Region Öst - U19 Regional',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/18726',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '10601',
    name: 'Region Öst - Distriktslag (Women)',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/10601',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18949',
    name: 'Region Öst - Rekreationshockey Dam',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18949',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  // Region Norr
  {
    id: '18565',
    name: 'Region Norr - HockeyTvåan',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/18565',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18570',
    name: 'Region Norr - HockeyTrean',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/18570',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18568',
    name: 'Region Norr - Preseason',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18568',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19885',
    name: 'Region Norr - U20 Regional',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19885',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18529',
    name: 'Region Norr - U18 Div 1',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18529',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '20008',
    name: 'Region Norr - U18 Regional',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/20008',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '20048',
    name: 'Region Norr - U16 div 1',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/20048',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '20011',
    name: 'Region Norr - U16 Regional',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/20011',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '17723',
    name: 'Region Norr - U16 SM-Kval',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/17723',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19210',
    name: 'Region Norr - U15',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19210',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18985',
    name: 'Region Norr - Preseson',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18985',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19185',
    name: 'Region Norr - U14',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19185',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19174',
    name: 'Region Norr - U13',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19174',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19264',
    name: 'Region Norr - U12P',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19264',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19095',
    name: 'Region Norr - U9-U12',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19095',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19070',
    name: 'Region Norr - Jämtl. Härjedalen',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19070',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18867',
    name: 'Region Norr - Medelpad',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18867',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18686',
    name: 'Region Norr - Norrbotten',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18686',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18762',
    name: 'Region Norr - Västerbotten',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18762',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '17407',
    name: 'Region Norr - Ångermanland',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/17407',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18574',
    name: 'Region Norr - NDHL DamEttan Norra',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18574',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '16183',
    name: 'Region Norr - DamTvåan',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/16183',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '16182',
    name: 'Region Norr - DamTrean',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/16182',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18796',
    name: 'Region Norr - Preseason (Women)',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18796',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '18563',
    name: 'Region Norr - U19 Regional',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18563',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19170',
    name: 'Region Norr - F13-16',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19170',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
  {
    id: '19096',
    name: 'Region Norr - F10-F12',
    url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19096',
    category: 'regional',
    tier: 1,
    addedAt: 0,
  },
];

let currentTheme: 'light' | 'dark' = 'light';

/**
 * Initialize popup
 */
async function init(): Promise<void> {
  try {
    // Load and apply theme
    await loadThemePreference();

    // Load and display favorites
    await loadFavorites();

    // Set up event listeners
    setupEventListeners();
  } catch (error) {
    // Silently handle initialization errors
  }
}

/**
 * Load theme preference and apply it
 */
async function loadThemePreference(): Promise<void> {
  const preference = await getThemePreference();
  currentTheme = preference.theme;

  const btn = document.getElementById('theme-toggle-btn');
  if (btn) {
    updateThemeButton(btn, currentTheme);
  }

  // Apply theme to popup
  if (currentTheme === 'dark') {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }
}

/**
 * Update theme button appearance and text
 */
function updateThemeButton(btn: HTMLElement, theme: 'light' | 'dark'): void {
  const icon = btn.querySelector('.theme-icon');
  const text = btn.querySelector('.theme-text');

  if (theme === 'dark') {
    if (icon) icon.textContent = '🌙';
    if (text) text.textContent = 'Dark Mode';
  } else {
    if (icon) icon.textContent = '☀️';
    if (text) text.textContent = 'Light Mode';
  }
}

/**
 * Load and display favorite leagues
 */
async function loadFavorites(): Promise<void> {
  const favorites = await getFavorites();
  const favoritesList = document.getElementById('favorites-list');

  if (!favoritesList) return;

  if (favorites.length === 0) {
    favoritesList.innerHTML = `
      <div class="empty-state">
        <p>No favorite leagues yet</p>
        <small>Click "Manage Leagues" to add some</small>
      </div>
    `;
    return;
  }

  // Group by category
  const byCategory = new Map<string, League[]>();

  favorites.forEach((league) => {
    if (!byCategory.has(league.category)) {
      byCategory.set(league.category, []);
    }
    byCategory.get(league.category)!.push(league);
  });

  let html = '';

  // Display categories in order
  const categoryOrder = ['men', 'women', 'tournament', 'university', 'cup', 'international', 'regional'];
  const categoryLabels: Record<string, string> = {
    men: "Men's",
    women: "Women's",
    tournament: 'Tournaments',
    university: 'University',
    cup: 'Cups',
    international: 'International',
    regional: 'Regional',
  };

  categoryOrder.forEach((cat) => {
    const leagues = byCategory.get(cat);
    if (!leagues) return;

    html += `<div class="category-group">
      <div class="category-label">${categoryLabels[cat]}</div>`;

    leagues.forEach((league) => {
      html += `
        <div class="favorite-item">
          <a href="${league.url}" target="_blank" class="favorite-link">
            ${league.name}
          </a>
          <button class="remove-favorite-btn" data-league-id="${league.id}" title="Remove from favorites">
            ✕
          </button>
        </div>
      `;
    });

    html += '</div>';
  });

  favoritesList.innerHTML = html;

  // Add event listeners to remove buttons
  document.querySelectorAll('.remove-favorite-btn').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const leagueId = (btn as HTMLElement).dataset.leagueId;
      if (leagueId) {
        await removeFavorite(leagueId);
        await notifyContentScriptOfChange();
        await loadFavorites();
      }
    });
  });
}

/**
 * Set up event listeners
 */
function setupEventListeners(): void {
  // Theme toggle
  document.getElementById('theme-toggle-btn')?.addEventListener('click', async () => {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    await setThemePreference({ theme: currentTheme, auto: false });

    // Update button
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) {
      updateThemeButton(btn, currentTheme);
    }

    // Apply to popup
    if (currentTheme === 'dark') {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }

    // Notify content scripts
    notifyContentScriptOfThemeChange();
  });

  // Manage leagues button
  document.getElementById('manage-leagues-btn')?.addEventListener('click', () => {
    showLeaguesModal();
  });

  // Modal close button
  document.querySelector('.modal-close')?.addEventListener('click', () => {
    hideLeaguesModal();
  });

  // Modal done button
  document.getElementById('modal-done-btn')?.addEventListener('click', () => {
    hideLeaguesModal();
  });

  // League search
  document.getElementById('league-search')?.addEventListener('input', (e) => {
    const query = (e.target as HTMLInputElement).value.toLowerCase();
    filterLeagues(query);
  });

  // Close modal on outside click
  document.getElementById('leagues-modal')?.addEventListener('click', (e) => {
    if (e.target === document.getElementById('leagues-modal')) {
      hideLeaguesModal();
    }
  });
}

/**
 * Show league selection modal
 */
async function showLeaguesModal(): Promise<void> {
  const modal = document.getElementById('leagues-modal');
  const leagueList = document.getElementById('league-list');

  if (!leagueList) return;

  const favorites = await getFavorites();
  const favoriteIds = new Set(favorites.map((f) => f.id));

  let html = '';

  // Group by category
  const byCategory = new Map<string, League[]>();

  ALL_LEAGUES.forEach((league) => {
    if (!byCategory.has(league.category)) {
      byCategory.set(league.category, []);
    }
    byCategory.get(league.category)!.push(league);
  });

  const categoryOrder = ['men', 'women', 'tournament', 'university', 'cup', 'international', 'regional'];
  const categoryLabels: Record<string, string> = {
    men: "Men's",
    women: "Women's",
    tournament: 'Tournaments',
    university: 'University',
    cup: 'Cups',
    international: 'International',
    regional: 'Regional',
  };

  categoryOrder.forEach((cat) => {
    const leagues = byCategory.get(cat);
    if (!leagues) return;

    html += `<div class="modal-category">
      <div class="modal-category-title">${categoryLabels[cat]}</div>`;

    leagues.forEach((league) => {
      const isFav = favoriteIds.has(league.id);
      html += `
        <label class="league-checkbox-label">
          <input type="checkbox" class="league-checkbox" data-league-id="${league.id}" ${isFav ? 'checked' : ''} />
          <span>${league.name}</span>
        </label>
      `;
    });

    html += '</div>';
  });

  leagueList.innerHTML = html;

  // Add event listeners to checkboxes
  document.querySelectorAll('.league-checkbox').forEach((checkbox) => {
    checkbox.addEventListener('change', async (e) => {
      const input = e.target as HTMLInputElement;
      const leagueId = input.dataset.leagueId;
      
      if (!leagueId) return;
      
      const league = ALL_LEAGUES.find((l) => l.id === leagueId);

      if (!league) return;

      if (input.checked) {
        await addFavorite(league);
      } else {
        await removeFavorite(leagueId);
      }

      await notifyContentScriptOfChange();
    });
  });

  modal?.classList.remove('hidden');
}

/**
 * Hide league selection modal
 */
function hideLeaguesModal(): void {
  const modal = document.getElementById('leagues-modal');
  modal?.classList.add('hidden');
  loadFavorites(); // Refresh favorites list
}

/**
 * Filter leagues in modal by search query
 */
function filterLeagues(query: string): void {
  const categories = document.querySelectorAll('.modal-category');

  categories.forEach((cat) => {
    let hasVisibleItems = false;

    const labels = cat.querySelectorAll('.league-checkbox-label');
    labels.forEach((label) => {
      const text = label.textContent?.toLowerCase() || '';
      const visible = text.includes(query);

      (label as HTMLElement).style.display = visible ? 'block' : 'none';
      if (visible) hasVisibleItems = true;
    });

    (cat as HTMLElement).style.display = hasVisibleItems ? 'block' : 'none';
  });
}

/**
 * Notify content scripts of theme change
 */
function notifyContentScriptOfThemeChange(): void {
  browser.tabs.query({ url: 'https://stats.swehockey.se/*' }).then((tabs) => {
    tabs.forEach((tab) => {
      if (tab.id) {
        browser.tabs.sendMessage(tab.id, {
          action: 'themeChanged',
          theme: currentTheme,
        });
      }
    });
  });
}

/**
 * Notify content scripts of favorites change
 */
function notifyContentScriptOfChange(): void {
  browser.tabs.query({ url: 'https://stats.swehockey.se/*' }).then((tabs) => {
    tabs.forEach((tab) => {
      if (tab.id) {
        browser.tabs.sendMessage(tab.id, {
          action: 'favoritesChanged',
        });
      }
    });
  });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
