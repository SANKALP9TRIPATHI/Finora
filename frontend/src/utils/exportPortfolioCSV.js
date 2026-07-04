import { saveAs } from "file-saver";

export const exportPortfolioCSV = (
  transactions
) => {

  const headers = [
    "Date",
    "Symbol",
    "Type",
    "Quantity",
    "Price",
  ];

  const rows =
    transactions.map(tx => [

      new Date(
        tx.date
      ).toLocaleDateString(),

      tx.symbol,

      tx.type,

      tx.quantity,

      tx.price,

    ]);

  const csv =
    [
      headers,
      ...rows,
    ]
      .map(row =>
        row.join(",")
      )
      .join("\n");

  const blob =
    new Blob(
      [csv],
      {
        type:
          "text/csv;charset=utf-8;"
      }
    );

  saveAs(
    blob,
    "portfolio-transactions.csv"
  );
};