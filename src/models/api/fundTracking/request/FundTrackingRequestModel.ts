export interface GetFundTrackingRequestModel {
  pageNumber: number;
  pageSize: number;

  // 2. Filters (เลือกใส่ตามที่หน้าจอ UI มีให้เลือก)
  searchKeyword?: string; // ค้นหาด้วยชื่อหรือ ID
  classAbbrName?: string[]; // เลือกเฉพาะบาง Class

  // 3. Sorting
  sortBy?: string; // เช่น 'tracking_error_percent' หรือ 'last_upd_date'
  sortDirection?: 'asc' | 'desc';
}
