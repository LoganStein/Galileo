import { useState } from "react";
import type { AccountData, Payment } from "../Types/stellar_account_types";

interface TransactionRowProps {
  tx: Payment;
  accountData: AccountData;
}

function TransactionRow({ tx, accountData }: TransactionRowProps) {
  const [detailed, setDetailed] = useState(false);
  const row = (
    <tr key={tx.id}>
      <td className="px-6 py-4 whitespacetransactions[transactions.length - 1].prev_page-nowrap text-sm text-gray-500">
        {tx.created}
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span
          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
            tx.to === accountData.address
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {tx.to === accountData.address ? "Received" : "Sent"}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
        {tx.amount}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {tx.asset_type !== "native" ? tx.asset_code : "XLM"}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
        <span
          //   href={`https://stellar.expert/explorer/public/tx/${tx.id}`}
          onClick={() => {
            setDetailed(!detailed);
          }}
          className="text-blue-600 hover:text-blue-900 cursor-pointer"
        >
          View
        </span>
      </td>
    </tr>
  );
  const rowDetailed = {/* TODO: implement a dropdown that opens up and displays more information about the transaction such as the sender */};
  return row;
}

export default TransactionRow;
