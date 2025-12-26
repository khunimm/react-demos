export interface AmcRequest {
  searchText?: string; // ค้นหาด้วยชื่อ
  pageNumber: number; // หน้าที่เท่าไหร่
  pageSize: number; // เอามากี่แถว
  sortBy?: 'name_th' | 'name_en'; // จะให้เรียงตามอะไร
}
