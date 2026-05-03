import type { POI } from '../types'

export interface MapSearchResult {
  pois: POI[]
  center: { lat: number; lng: number }
  address: string
}

const MOCK_POIS: POI[] = [
  { type: 'school', name: '阳光小学', distance: 150, count: 1 },
  { type: 'hospital', name: '社区卫生服务中心', distance: 800, count: 1 },
  { type: 'residential', name: '阳光花园小区', distance: 200, count: 3 },
  { type: 'office', name: '科技园写字楼', distance: 1200, count: 2 },
  { type: 'shopping', name: '万达广场', distance: 2500, count: 1 },
  { type: 'transport', name: '地铁3号线阳光站', distance: 600, count: 1 },
  { type: 'school', name: '实验中学', distance: 900, count: 1 },
  { type: 'park', name: '阳光公园', distance: 500, count: 1 },
  { type: 'restaurant', name: '美食街', distance: 300, count: 8 },
  { type: 'bank', name: '工商银行', distance: 400, count: 2 },
]

export async function searchNearbyPOIs(_address: string, _radius = 1000): Promise<MapSearchResult> {
  await new Promise((r) => setTimeout(r, 800))

  const shuffled = [...MOCK_POIS].sort(() => Math.random() - 0.5)
  const pois = shuffled.slice(0, 5 + Math.floor(Math.random() * 4))

  return {
    pois: pois.map((p) => ({ ...p, distance: p.distance + Math.floor(Math.random() * 200 - 100) })),
    center: { lat: 31.2304 + Math.random() * 0.02 - 0.01, lng: 121.4737 + Math.random() * 0.02 - 0.01 },
    address: _address || '上海市浦东新区阳光路100号',
  }
}

export function getCompetitorMarkers(): { name: string; lat: number; lng: number; brand: string; type: string }[] {
  return [
    { name: '美宜佳', lat: 31.2308, lng: 121.474, brand: '美宜佳', type: '便利店' },
    { name: '零食很忙', lat: 31.2315, lng: 121.475, brand: '零食很忙', type: '零食店' },
    { name: '全家', lat: 31.2295, lng: 121.4725, brand: '全家', type: '便利店' },
  ]
}
