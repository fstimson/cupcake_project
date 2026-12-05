import React from 'react';
import { ArrowRight, Briefcase, CalendarDays, Download, FileSpreadsheet, ShoppingBag } from 'lucide-react';

const retailFields = [
  'walmart_calendar_week',
  'fineline_number',
  'fineline_description',
  'color_description',
  'base_unit_retail_amount',
  'unit_cost_amount',
  'send_traits',
  'product_description',
  'prime_item_description',
  'item_status_code',
  'item_start_date',
  'item_replenishment_indicator',
  'item_order_effective_date',
  'estimated_out_of_stock_date',
  'season_year',
  'brand_name',
  'vendor_stock_id',
  'all_links_item_description',
  'all_links_item_number',
  'base_retail_uom_code',
  'size_description',
  'walmart_item_number',
  'walmart_upc_description',
  'walmart_upc_number',
  'store_number',
  'accounting_department_number',
  'pos_quantity_this_year',
  'pos_sales_this_year',
  'repl_instock_percentage_this_year',
  'store_in_transit_quantity_this_year',
  'store_in_warehouse_quantity_this_year',
  'store_on_order_quantity_this_year',
  'max_shelf_quantity_last_year',
  'max_shelf_quantity_this_year',
  'instock_percentage_this_year',
  'valid_store_count_this_year',
  'net_receipt_quantity_this_year',
  'target_shelf_quantity_this_year',
  'pos_store_count_this_year',
  'store_on_hand_quantity_this_year_eop',
  'traited_store_count_this_year',
  'traited_item_count_this_year',
  'net_receipt_retail_amount_this_year',
  'net_rcpt_cost_amnt_this_year',
  'gross_receipt_quantity_this_year'
];

const payrollInformation = [
  'Employee records',
  'Pay period and paycheck dates',
  'Regular and other earnings',
  'Payroll deductions',
  'Benefits information',
  'Net pay records'
];

const Data: React.FC = () => {
  return (
    <div className="bg-white text-gray-900">
      <section className="border-b border-gray-200 bg-white px-6 pb-10 pt-4 sm:px-10 lg:px-20 lg:pb-12 lg:pt-6">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-4xl font-bold tracking-[1px] text-gray-900 sm:text-5xl">Data</h1>
          <p className="mt-5 max-w-3xl text-lg font-light leading-8 text-gray-600 sm:text-xl">
            Two high-value datasets available for purchase: a detailed retail sales and inventory file, and a structured payroll file built from real-world records.
          </p>
        </div>
      </section>

      <section id="datasets" className="px-6 py-10 sm:px-10 lg:px-20 lg:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
            <article className="group flex h-full flex-col border border-slate-200 bg-white shadow-[0_12px_40px_rgba(8,36,63,0.06)] transition-shadow duration-300 hover:shadow-[0_18px_50px_rgba(8,36,63,0.12)]">
              <div className="flex min-h-[192px] items-start justify-between bg-gray-800 p-8 text-white">
                <div>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10">
                    <ShoppingBag size={22} strokeWidth={1.5} />
                  </div>
                  <p className="text-xs font-medium uppercase tracking-[3px] text-gray-300">Dataset 01</p>
                  <h3 className="mt-3 text-2xl font-medium leading-tight">Mass Merchant Retail Sales &amp; Inventory</h3>
                </div>
                <FileSpreadsheet className="hidden text-white/50 sm:block" size={34} strokeWidth={1} />
              </div>
              <div className="flex flex-1 flex-col p-8">
                <div className="grid grid-cols-2 gap-4 border-b border-slate-200 pb-7 text-sm">
                  <div>
                    <p className="text-xs uppercase tracking-[2px] text-slate-400">Coverage</p>
                    <p className="mt-2 font-medium text-gray-900">2023–2025</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[2px] text-slate-400">Scale</p>
                    <p className="mt-2 font-medium text-gray-900">65 million lines</p>
                  </div>
                </div>
                <p className="mt-7 text-sm leading-7 text-slate-600">
                  A detailed view of mass merchant retail activity across stores, products, inventory, receipts, sales, replenishment, and in-stock measures. The file includes 2,600 stores and 700 SKUs with product and store-level fields.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="/Retail_Sample_data.csv"
                    download
                    className="inline-flex items-center justify-center gap-2 bg-gray-800 px-5 py-3 text-xs font-medium uppercase tracking-[1.5px] text-white transition-colors duration-300 hover:bg-gray-900"
                  >
                    <Download size={15} />
                    Download sample
                  </a>
                  <a
                    href="#retail-fields"
                    className="inline-flex items-center justify-center gap-2 border border-slate-300 px-5 py-3 text-xs font-medium uppercase tracking-[1.5px] text-gray-900 transition-colors duration-300 hover:border-gray-700 hover:text-gray-900"
                  >
                    View retail fields
                    <ArrowRight size={15} />
                  </a>
                </div>
                <details id="retail-fields" className="mt-8 border-t border-slate-200 pt-5">
                  <summary className="cursor-pointer list-none text-xs font-medium uppercase tracking-[2px] text-gray-900 transition-colors hover:text-gray-700">View all retail fields</summary>
                  <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                    {retailFields.map((field) => (
                      <code key={field} className="break-all text-[11px] leading-5 text-slate-500">{field}</code>
                    ))}
                  </div>
                </details>
              </div>
            </article>

            <article className="group flex h-full flex-col border border-slate-200 bg-white shadow-[0_12px_40px_rgba(8,36,63,0.06)] transition-shadow duration-300 hover:shadow-[0_18px_50px_rgba(8,36,63,0.12)]">
              <div className="flex min-h-[192px] items-start justify-between bg-gray-800 p-8 text-white">
                <div>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10">
                    <Briefcase size={22} strokeWidth={1.5} />
                  </div>
                  <p className="text-xs font-medium uppercase tracking-[3px] text-gray-300">Dataset 02</p>
                  <h3 className="mt-3 text-2xl font-medium leading-tight">Payroll Dataset</h3>
                </div>
                <CalendarDays className="hidden text-white/50 sm:block" size={34} strokeWidth={1} />
              </div>
              <div className="flex flex-1 flex-col p-8">
                <div className="grid grid-cols-2 gap-4 border-b border-slate-200 pb-7 text-sm">
                  <div>
                    <p className="text-xs uppercase tracking-[2px] text-slate-400">Coverage</p>
                    <p className="mt-2 font-medium text-gray-900">2016–2024</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[2px] text-slate-400">Scale</p>
                    <p className="mt-2 font-medium text-gray-900">105 employees</p>
                  </div>
                </div>
                <p className="mt-7 text-sm leading-7 text-slate-600">
                  A clean payroll file with paycheck-level detail across employee records, earnings, deductions, benefits, and net pay. It provides a consistent historical record spanning nine years.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#payroll-fields"
                    className="inline-flex items-center justify-center gap-2 bg-gray-800 px-5 py-3 text-xs font-medium uppercase tracking-[1.5px] text-white transition-colors duration-300 hover:bg-gray-900"
                  >
                    View payroll fields
                    <ArrowRight size={15} />
                  </a>
                </div>
                <details id="payroll-fields" className="mt-8 border-t border-slate-200 pt-5">
                  <summary className="cursor-pointer list-none text-xs font-medium uppercase tracking-[2px] text-gray-900 transition-colors hover:text-gray-700">View included information</summary>
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {payrollInformation.map((field) => (
                      <div key={field} className="border-l-2 border-gray-300 pl-3 text-sm leading-5 text-slate-600">{field}</div>
                    ))}
                  </div>
                  <p className="mt-5 text-xs leading-5 text-slate-400">The payroll workbook link will be added here when the file is placed on the site.</p>
                </details>
              </div>
            </article>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Data;
