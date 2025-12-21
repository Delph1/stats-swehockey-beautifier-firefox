/**
 * Popup script for managing favorites and settings
 */

import {
  getFavorites,
  addFavorite,
  removeFavorite,
  getBeautifierSettings,
  updateBeautifierSettings,
  type League,
} from '../utils/storage';

// All available leagues
const ALL_LEAGUES: League[] = [
  // National - Men
  { id: '18263', name: 'SHL', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/18263', category: 'men', tier: 1, addedAt: 0 },
  { id: '18266', name: 'HockeyAllsvenskan', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18266', category: 'men', tier: 2, addedAt: 0 },
  { id: '18264', name: 'Hockeyettan', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/18264', category: 'men', tier: 3, addedAt: 0 },
  { id: '19313', name: 'Svenska Universitetshockeyligan', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19313', category: 'men', tier: 3, addedAt: 0 },
  { id: '19767', name: 'Svenska Cupen U20', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19767', category: 'men', tier: 3, addedAt: 0 },
  { id: '18269', name: 'U20 Nationell', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18269', category: 'men', tier: 3, addedAt: 0 },
  { id: '19937', name: 'U18 Nationell', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19937', category: 'men', tier: 3, addedAt: 0 },
  { id: '17795', name: 'U16 SM-slutspel', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/17795', category: 'men', tier: 3, addedAt: 0 },
  { id: '18400', name: 'TV-pucken Pojkar', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18400', category: 'men', tier: 3, addedAt: 0 },
  // National - Women
  { id: '18267', name: 'SDHL', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18267', category: 'women', tier: 1, addedAt: 0 },
  { id: '17951', name: 'U19 Nationell', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/17951', category: 'women', tier: 2, addedAt: 0 },
  { id: '19820', name: 'Hockeyallsvenskan Dam Norra', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19820', category: 'women', tier: 2, addedAt: 0 },
  { id: '19821', name: 'Hockeyallsvenskan Dam Södra', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19821', category: 'women', tier: 2, addedAt: 0 },
  { id: '18521', name: 'TV-pucken Flickor', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18521', category: 'women', tier: 3, addedAt: 0 },
  // Tournaments
  { id: '18553', name: 'Preseason Games Herr', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18553', category: 'tournament', tier: 1, addedAt: 0 },
  { id: '18294', name: 'Preseason Games HockeyEttan', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18294', category: 'tournament', tier: 1, addedAt: 0 },
  { id: '18300', name: 'Preseason Games U20', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18300', category: 'tournament', tier: 1, addedAt: 0 },
  { id: '18326', name: 'Camps', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18326', category: 'tournament', tier: 1, addedAt: 0 },
  { id: '18296', name: 'Preseason Games Dam', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18296', category: 'tournament', tier: 1, addedAt: 0 },
  // International
  { id: '10318', name: 'Tre Kronor', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/10318', category: 'international', tier: 1, addedAt: 0 },
  { id: '15464', name: 'U20 (Men)', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/15464', category: 'international', tier: 1, addedAt: 0 },
  { id: '19392', name: 'U18 (Men)', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19392', category: 'international', tier: 1, addedAt: 0 },
  { id: '14475', name: 'U19 (Men)', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/14475', category: 'international', tier: 1, addedAt: 0 },
  { id: '13443', name: 'U17 (Men)', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/13443', category: 'international', tier: 1, addedAt: 0 },
  { id: '17760', name: 'U16 (Men)', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/17760', category: 'international', tier: 1, addedAt: 0 },
  { id: '17620', name: 'Tre Kronor Legends', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/17620', category: 'international', tier: 1, addedAt: 0 },
  { id: '19845', name: 'U18 (Women)', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19845', category: 'international', tier: 1, addedAt: 0 },
  { id: '11358', name: 'Damkronorna', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/11358', category: 'international', tier: 1, addedAt: 0 },
  { id: '15940', name: 'U16 (Women)', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/15940', category: 'international', tier: 1, addedAt: 0 },
  // Regional - Syd
  { id: '19903', name: 'Region Syd - HockeyTvåan', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19903', category: 'syd', tier: 1, addedAt: 0 },
  { id: '18419', name: 'Region Syd - Preseason', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18419', category: 'syd', tier: 1, addedAt: 0 },
  { id: '19917', name: 'Region Syd - HockeyTrean', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19917', category: 'syd', tier: 1, addedAt: 0 },
  { id: '15951', name: 'Region Syd - Kval U20 Div 1', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/15951', category: 'syd', tier: 1, addedAt: 0 },
  { id: '19887', name: 'Region Syd - U20 Div 1', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19887', category: 'syd', tier: 1, addedAt: 0 },
  { id: '20051', name: 'Region Syd - U20 Regional', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/20051', category: 'syd', tier: 1, addedAt: 0 },
  { id: '17875', name: 'Region Syd - U18 Div 1', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/17875', category: 'syd', tier: 1, addedAt: 0 },
  { id: '19101', name: 'Region Syd - U18 Div 2', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19101', category: 'syd', tier: 1, addedAt: 0 },
  { id: '20050', name: 'Region Syd - U18 Regional', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/20050', category: 'syd', tier: 1, addedAt: 0 },
  { id: '20057', name: 'Region Syd - U16 Regional', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/20057', category: 'syd', tier: 1, addedAt: 0 },
  { id: '19540', name: 'Region Syd - U16', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/19540', category: 'syd', tier: 1, addedAt: 0 },
  { id: '17742', name: 'Region Syd - U16 SM-kval', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/17742', category: 'syd', tier: 1, addedAt: 0 },
  { id: '17912', name: 'Region Syd - Distriktslag', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/17912', category: 'syd', tier: 1, addedAt: 0 },
  { id: '18911', name: 'Region Syd - Blekinge', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18911', category: 'syd', tier: 1, addedAt: 0 },
  { id: '19308', name: 'Region Syd - Bohuslän-Dals', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/19308', category: 'syd', tier: 1, addedAt: 0 },
  { id: '19536', name: 'Region Syd - Göteborg', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19536', category: 'syd', tier: 1, addedAt: 0 },
  { id: '18854', name: 'Region Syd - Skåne', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18854', category: 'syd', tier: 1, addedAt: 0 },
  { id: '18984', name: 'Region Syd - Småland', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18984', category: 'syd', tier: 1, addedAt: 0 },
  { id: '19371', name: 'Region Syd - Västergötland', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/19371', category: 'syd', tier: 1, addedAt: 0 },
  { id: '18526', name: 'Region Syd - Östergötland', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18526', category: 'syd', tier: 1, addedAt: 0 },
  { id: '18614', name: 'Region Syd - NDHL DamEttan Södra', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18614', category: 'syd', tier: 1, addedAt: 0 },
  { id: '14101', name: 'Region Syd - DamTvåan', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/14101', category: 'syd', tier: 1, addedAt: 0 },
  { id: '15703', name: 'Region Syd - Distriktslag (Women)', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/15703', category: 'syd', tier: 1, addedAt: 0 },
  { id: '19742', name: 'Region Syd - U19 Regional', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19742', category: 'syd', tier: 1, addedAt: 0 },
  { id: '18428', name: 'Region Väst - HockeyTvåan', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/18428', category: 'väst', tier: 1, addedAt: 0 },
  { id: '18532', name: 'Region Väst - HockeyTrean', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18532', category: 'väst', tier: 1, addedAt: 0 },
  { id: '13643', name: 'Region Väst - Preseason Games Senior', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/13643', category: 'väst', tier: 1, addedAt: 0 },
  { id: '18868', name: 'Region Väst - U20 Div 1', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/18868', category: 'väst', tier: 1, addedAt: 0 },
  { id: '18323', name: 'Region Väst - U20 Regional', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18323', category: 'väst', tier: 1, addedAt: 0 },
  { id: '16060', name: 'Region Väst - U20 Super Challenge', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/16060', category: 'väst', tier: 1, addedAt: 0 },
  { id: '18887', name: 'Region Väst - U18 Div 1', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18887', category: 'väst', tier: 1, addedAt: 0 },
  { id: '19975', name: 'Region Väst - U18 Regional', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19975', category: 'väst', tier: 1, addedAt: 0 },
  { id: '18399', name: 'Region Väst - Distriktslag', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18399', category: 'väst', tier: 1, addedAt: 0 },
  { id: '18325', name: 'Region Väst - U16 Regional', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18325', category: 'väst', tier: 1, addedAt: 0 },
  { id: '19330', name: 'Region Väst - Dalarna', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/19330', category: 'väst', tier: 1, addedAt: 0 },
  { id: '18378', name: 'Region Väst - Gästrikland', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18378', category: 'väst', tier: 1, addedAt: 0 },
  { id: '19098', name: 'Region Väst - Hälsingland', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/19098', category: 'väst', tier: 1, addedAt: 0 },
  { id: '18412', name: 'Region Väst - Värmland', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18412', category: 'väst', tier: 1, addedAt: 0 },
  { id: '19801', name: 'Region Väst - Västmanland', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/19801', category: 'väst', tier: 1, addedAt: 0 },
  { id: '19305', name: 'Region Väst - Örebro', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/19305', category: 'väst', tier: 1, addedAt: 0 },
  { id: '18287', name: 'Region Väst - NDHL DamEttan Västra', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18287', category: 'väst', tier: 1, addedAt: 0 },
  { id: '18411', name: 'Region Väst - U19 Regional', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18411', category: 'väst', tier: 1, addedAt: 0 },
  { id: '18284', name: 'Region Väst - F16', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/18284', category: 'väst', tier: 1, addedAt: 0 },
  { id: '18398', name: 'Region Väst - Distriktslag (Women)', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18398', category: 'väst', tier: 1, addedAt: 0 },
  { id: '18818', name: 'Region Öst - HockeyTvåan', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/18818', category: 'öst', tier: 1, addedAt: 0 },
  { id: '18696', name: 'Region Öst - Preseason', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18696', category: 'öst', tier: 1, addedAt: 0 },
  { id: '19859', name: 'Region Öst - HockeyTrean', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19859', category: 'öst', tier: 1, addedAt: 0 },
  { id: '19223', name: 'Region Öst - HockeyFyran', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19223', category: 'öst', tier: 1, addedAt: 0 },
  { id: '18734', name: 'Region Öst - Landskamper Paraishockey', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18734', category: 'öst', tier: 1, addedAt: 0 },
  { id: '19864', name: 'Region Öst - U20 Div 1', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19864', category: 'öst', tier: 1, addedAt: 0 },
  { id: '19863', name: 'Region Öst - U20 Regional', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19863', category: 'öst', tier: 1, addedAt: 0 },
  { id: '20009', name: 'Region Öst - U18 Div 1', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/20009', category: 'öst', tier: 1, addedAt: 0 },
  { id: '20014', name: 'Region Öst - U18 Regional', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/20014', category: 'öst', tier: 1, addedAt: 0 },
  { id: '17794', name: 'Region Öst - U16', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/17794', category: 'öst', tier: 1, addedAt: 0 },
  { id: '10600', name: 'Region Öst - Distriktslag', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/10600', category: 'öst', tier: 1, addedAt: 0 },
  { id: '19191', name: 'Region Öst - Gotland', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/19191', category: 'öst', tier: 1, addedAt: 0 },
  { id: '18699', name: 'Region Öst - Stockholm', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18699', category: 'öst', tier: 1, addedAt: 0 },
  { id: '18921', name: 'Region Öst - Södermanland', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18921', category: 'öst', tier: 1, addedAt: 0 },
  { id: '18446', name: 'Region Öst - Uppland', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18446', category: 'öst', tier: 1, addedAt: 0 },
  { id: '19935', name: 'Region Öst - NDHL DamEttan Östra', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19935', category: 'öst', tier: 1, addedAt: 0 },
  { id: '19289', name: 'Region Öst - DamTvåan', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19289', category: 'öst', tier: 1, addedAt: 0 },
  { id: '18612', name: 'Region Öst - Preseason', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18612', category: 'öst', tier: 1, addedAt: 0 },
  { id: '18726', name: 'Region Öst - U19 Regional', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/18726', category: 'öst', tier: 1, addedAt: 0 },
  { id: '10601', name: 'Region Öst - Distriktslag (Women)', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/10601', category: 'öst', tier: 1, addedAt: 0 },
  { id: '18949', name: 'Region Öst - Rekreationshockey Dam', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18949', category: 'öst', tier: 1, addedAt: 0 },
  { id: '18565', name: 'Region Norr - HockeyTvåan', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/18565', category: 'norr', tier: 1, addedAt: 0 },
  { id: '18570', name: 'Region Norr - HockeyTrean', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/18570', category: 'norr', tier: 1, addedAt: 0 },
  { id: '18568', name: 'Region Norr - Preseason', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18568', category: 'norr', tier: 1, addedAt: 0 },
  { id: '19885', name: 'Region Norr - U20 Regional', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19885', category: 'norr', tier: 1, addedAt: 0 },
  { id: '18529', name: 'Region Norr - U18 Div 1', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18529', category: 'norr', tier: 1, addedAt: 0 },
  { id: '20008', name: 'Region Norr - U18 Regional', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/20008', category: 'norr', tier: 1, addedAt: 0 },
  { id: '20048', name: 'Region Norr - U16 div 1', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/20048', category: 'norr', tier: 1, addedAt: 0 },
  { id: '20011', name: 'Region Norr - U16 Regional', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/20011', category: 'norr', tier: 1, addedAt: 0 },
  { id: '17723', name: 'Region Norr - U16 SM-Kval', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/17723', category: 'norr', tier: 1, addedAt: 0 },
  { id: '19210', name: 'Region Norr - U15', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19210', category: 'norr', tier: 1, addedAt: 0 },
  { id: '18985', name: 'Region Norr - Preseson', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18985', category: 'norr', tier: 1, addedAt: 0 },
  { id: '19185', name: 'Region Norr - U14', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19185', category: 'norr', tier: 1, addedAt: 0 },
  { id: '19174', name: 'Region Norr - U13', url: 'https://stats.swehockey.se/ScheduleAndResults/Live/19174', category: 'norr', tier: 1, addedAt: 0 },
  { id: '19264', name: 'Region Norr - U12P', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19264', category: 'norr', tier: 1, addedAt: 0 },
  { id: '19095', name: 'Region Norr - U9-U12', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19095', category: 'norr', tier: 1, addedAt: 0 },
  { id: '19070', name: 'Region Norr - Jämtl. Härjedalen', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19070', category: 'norr', tier: 1, addedAt: 0 },
  { id: '18867', name: 'Region Norr - Medelpad', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18867', category: 'norr', tier: 1, addedAt: 0 },
  { id: '18686', name: 'Region Norr - Norrbotten', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18686', category: 'norr', tier: 1, addedAt: 0 },
  { id: '18762', name: 'Region Norr - Västerbotten', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/18762', category: 'norr', tier: 1, addedAt: 0 },
  { id: '17407', name: 'Region Norr - Ångermanland', url: 'https://stats.swehockey.se/ScheduleAndResults/Schedule/17407', category: 'norr', tier: 1, addedAt: 0 },
  { id: '18574', name: 'Region Norr - NDHL DamEttan Norra', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18574', category: 'norr', tier: 1, addedAt: 0 },
  { id: '16183', name: 'Region Norr - DamTvåan', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/16183', category: 'norr', tier: 1, addedAt: 0 },
  { id: '16182', name: 'Region Norr - DamTrean', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/16182', category: 'norr', tier: 1, addedAt: 0 },
  { id: '18796', name: 'Region Norr - Preseason (Women)', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18796', category: 'norr', tier: 1, addedAt: 0 },
  { id: '18563', name: 'Region Norr - U19 Regional', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/18563', category: 'norr', tier: 1, addedAt: 0 },
  { id: '19170', name: 'Region Norr - F13-16', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19170', category: 'norr', tier: 1, addedAt: 0 },
  { id: '19096', name: 'Region Norr - F10-F12', url: 'https://stats.swehockey.se/ScheduleAndResults/Overview/19096', category: 'norr', tier: 1, addedAt: 0 },
];

async function loadFavorites(): Promise<void> {
  const favorites = await getFavorites();
  const list = document.getElementById('favorites-list');
  
  if (!list) return;

  if (favorites.length === 0) {
    list.innerHTML = '<div class="empty-state"><p>Inga favoriter än</p><small>Klicka på "Hantera ligor" för att lägga till några</small></div>';
    return;
  }

  const byCategory = new Map<string, League[]>();
  favorites.forEach(league => {
    if (!byCategory.has(league.category)) {
      byCategory.set(league.category, []);
    }
    byCategory.get(league.category)!.push(league);
  });

  const categoryLabels: Record<string, string> = {
    men: "Men's",
    women: "Women's",
    tournament: 'Tournaments',
    university: 'University',
    cup: 'Cups',
    international: 'International',
    syd: 'Region Syd',
    väst: 'Region Väst',
    öst: 'Region Öst',
    norr: 'Region Norr',
  };

  let html = '';
  ['men', 'women', 'tournament', 'university', 'cup', 'international', 'syd', 'väst', 'öst', 'norr'].forEach(cat => {
    const leagues = byCategory.get(cat);
    if (!leagues) return;
    html += `<div class="category-group"><div class="category-label">${categoryLabels[cat]}</div>`;
    leagues.forEach(league => {
      html += `<div class="favorite-item"><a href="${league.url}" target="_blank" class="favorite-link">${league.name}</a><button class="remove-favorite-btn" data-league-id="${league.id}" title="Remove from favorites">✕</button></div>`;
    });
    html += '</div>';
  });

  list.innerHTML = html;

  // Add remove button listeners
  document.querySelectorAll('.remove-favorite-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const id = (btn as HTMLButtonElement).dataset.leagueId;
      if (id) {
        await removeFavorite(id);
        await notifyContentScriptOfChange();
        await loadFavorites();
      }
    });
  });
}

async function showModal(): Promise<void> {
  const modal = document.getElementById('leagues-modal');
  const leagueList = document.getElementById('league-list');
  
  if (!leagueList) return;

  const favorites = await getFavorites();
  const favIds = new Set(favorites.map(f => f.id));

  const byCategory = new Map<string, League[]>();
  ALL_LEAGUES.forEach(league => {
    if (!byCategory.has(league.category)) {
      byCategory.set(league.category, []);
    }
    byCategory.get(league.category)!.push(league);
  });

  const categoryLabels: Record<string, string> = {
    men: "Men's",
    women: "Women's",
    tournament: 'Tournaments',
    university: 'University',
    cup: 'Cups',
    international: 'International',
    syd: 'Region Syd',
    väst: 'Region Väst',
    öst: 'Region Öst',
    norr: 'Region Norr',
  };

  let html = '';
  ['men', 'women', 'tournament', 'university', 'cup', 'international', 'syd', 'väst', 'öst', 'norr'].forEach(cat => {
    const leagues = byCategory.get(cat);
    if (!leagues) return;
    html += `<div class="modal-category"><div class="modal-category-title">${categoryLabels[cat]}</div>`;
    leagues.forEach(league => {
      const checked = favIds.has(league.id) ? 'checked' : '';
      html += `<label class="league-checkbox-label"><input type="checkbox" class="league-checkbox" data-league-id="${league.id}" ${checked} /><span>${league.name}</span></label>`;
    });
    html += '</div>';
  });

  leagueList.innerHTML = html;

  // Add checkbox listeners
  document.querySelectorAll('.league-checkbox').forEach(cb => {
    cb.addEventListener('change', async (e) => {
      const checkbox = e.target as HTMLInputElement;
      const leagueId = checkbox.dataset.leagueId;
      if (!leagueId) return;

      const league = ALL_LEAGUES.find(l => l.id === leagueId);
      if (!league) return;

      if (checkbox.checked) {
        await addFavorite(league);
      } else {
        await removeFavorite(leagueId);
      }
      await notifyContentScriptOfChange();
    });
  });

  modal?.classList.remove('hidden');
}

function hideModal(): void {
  const modal = document.getElementById('leagues-modal');
  modal?.classList.add('hidden');
  loadFavorites();
}

function filterLeagues(query: string): void {
  document.querySelectorAll('.modal-category').forEach(cat => {
    let hasVisible = false;
    cat.querySelectorAll('.league-checkbox-label').forEach(label => {
      const text = label.textContent?.toLowerCase() || '';
      const visible = text.includes(query);
      (label as HTMLElement).style.display = visible ? 'block' : 'none';
      if (visible) hasVisible = true;
    });
    (cat as HTMLElement).style.display = hasVisible ? 'block' : 'none';
  });
}

function notifyContentScriptOfChange(): void {
  browser.tabs.query({ url: 'https://stats.swehockey.se/*' }).then(tabs => {
    tabs.forEach(tab => {
      if (tab.id) {
        browser.tabs.sendMessage(tab.id, { action: 'favoritesChanged' });
      }
    });
  });
}

function setupListeners(): void {
  const manageBtn = document.getElementById('manage-leagues-btn');
  if (manageBtn) {
    manageBtn.addEventListener('click', () => {
      console.log('Button clicked, showing modal');
      showModal();
    });
  }

  const closeBtn = document.querySelector('.modal-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', hideModal);
  }

  const doneBtn = document.getElementById('modal-done-btn');
  if (doneBtn) {
    doneBtn.addEventListener('click', hideModal);
  }

  const searchInput = document.getElementById('league-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = (e.target as HTMLInputElement).value.toLowerCase();
      filterLeagues(query);
    });
  }

  const modal = document.getElementById('leagues-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        hideModal();
      }
    });
  }
}

/**
 * Load and setup settings
 */
async function setupSettings(): Promise<void> {
  const settings = await getBeautifierSettings();

  // Set toggle states
  const swehockeyToggle = document.getElementById(
    'enable-swehockey'
  ) as HTMLButtonElement;
  const shlToggle = document.getElementById('enable-shl') as HTMLButtonElement;

  if (swehockeyToggle) {
    if (settings.enableSwehockey) {
      swehockeyToggle.classList.add('active');
    }
    swehockeyToggle.addEventListener('click', async () => {
      swehockeyToggle.classList.toggle('active');
      await updateBeautifierSettings({
        enableSwehockey: swehockeyToggle.classList.contains('active'),
      });
    });
  }

  if (shlToggle) {
    if (settings.enableShl) {
      shlToggle.classList.add('active');
    }
    shlToggle.addEventListener('click', async () => {
      shlToggle.classList.toggle('active');
      await updateBeautifierSettings({
        enableShl: shlToggle.classList.contains('active'),
      });
    });
  }
}

/**
 * Setup tab switching
 */
function setupTabs(): void {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      const tabName = target.getAttribute('data-tab');

      // Remove active class from all buttons and contents
      tabButtons.forEach((b) => b.classList.remove('active'));
      tabContents.forEach((c) => c.classList.remove('active'));

      // Add active class to clicked button and corresponding content
      target.classList.add('active');
      const content = document.getElementById(`${tabName}-tab`);
      if (content) {
        content.classList.add('active');
      }
    });
  });
}

async function init(): Promise<void> {
  console.log('Popup initialized');
  setupTabs();
  await loadFavorites();
  await setupSettings();
  setupListeners();
}

// Start when ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
