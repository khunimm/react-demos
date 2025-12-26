import React from 'react';
import type { FundAMC } from '../models/api/amc/response/AmcResponse';

interface Props {
  data: FundAMC[];
}

const AmcListTable: React.FC<Props> = ({ data }) => {
  return (
    <table border={1} style={{ width: '100%' }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name (TH)</th>
          <th>Name (EN)</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.unique_id}>
            <td>{item.unique_id}</td>
            <td>{item.name_th}</td>
            <td>{item.name_en}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default AmcListTable;
