import React, { useEffect, useState } from 'react';
import { fetchAmcData } from '../helpers/amcHelper';
import type { FundAMC } from '../models/api/amc/response/AmcResponse';
import AmcListTable from '../components/AmcListTable';
import type { AmcRequest } from '../models/api/amc/request/AmcRequest';

const AmcListPage: React.FC = () => {
  const [amcData, setAmcData] = useState<FundAMC[]>([]);
  // เก็บสถานะของ Request ไว้ใน State
  const [request, setRequest] = useState<AmcRequest>({
    pageNumber: 1,
    pageSize: 5, // ลองเอาแค่หน้าละ 5 แถวเพื่อดูการแบ่งหน้า
    searchText: '',
  });

  useEffect(() => {
    // ทุกครั้งที่ request เปลี่ยน (หน้าเปลี่ยน หรือพิมพ์ค้นหา) ให้ยิง API ใหม่
    fetchAmcData(request).then(setAmcData);
  }, [request]);

  return (
    <div>
      {/* 1. ส่วนเลือกคุณสมบัติ (Filter) */}
      <input
        placeholder="ค้นหาชื่อ บลจ..."
        onChange={(e) =>
          setRequest({ ...request, searchText: e.target.value, pageNumber: 1 })
        }
      />

      <AmcListTable data={amcData} />

      {/* 2. ส่วนการแบ่งหน้า (Pagination) */}
      <button
        onClick={() =>
          setRequest({ ...request, pageNumber: request.pageNumber - 1 })
        }
      >
        ก่อนหน้า
      </button>
      <span> หน้าที่ {request.pageNumber} </span>
      <button
        onClick={() =>
          setRequest({ ...request, pageNumber: request.pageNumber + 1 })
        }
      >
        ถัดไป
      </button>
    </div>
  );
};
export default AmcListPage;
