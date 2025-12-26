import type { AmcListResponse } from '../models/api/amc/response/AmcResponse';
import type { AmcRequest } from '../models/api/amc/request/AmcRequest';

export const fetchAmcData = async (
  params: AmcRequest,
): Promise<AmcListResponse> => {
  const response = await fetch('/api-sec/FundDailyInfo/amc', {
    headers: {
      'Ocp-Apim-Subscription-Key': '09c733f5683b49719d57096f8c30eb64',
    },
  });

  const allData: AmcListResponse = await response.json();

  // --- จำลองระบบ Screening (เหมือนที่ Backend รุ่นพี่ทำ) ---
  let filteredData = allData;

  console.log(filteredData);

  // 1. กรองตามชื่อ
  // ในไฟล์ amcHelper.ts ตรงส่วนจำลองระบบ Screening

  if (params.searchText) {
    const searchKeyword = params.searchText.toLowerCase().trim(); // ทำเป็นตัวเล็กและตัดช่องว่าง

    filteredData = filteredData.filter((item) => {
      // เช็คทั้งชื่อไทยและชื่ออังกฤษ และทำเป็นตัวเล็กก่อนเทียบ
      const nameTh = item.name_th.toLowerCase();
      const nameEn = item.name_en.toLowerCase();

      return nameTh.includes(searchKeyword) || nameEn.includes(searchKeyword);
    });
  }

  // 2. ทำระบบแบ่งหน้า (Pagination)
  const start = (params.pageNumber - 1) * params.pageSize;
  const end = start + params.pageSize;

  return filteredData.slice(start, end); // ส่งกลับไปแค่เฉพาะหน้านั้นๆ
};
