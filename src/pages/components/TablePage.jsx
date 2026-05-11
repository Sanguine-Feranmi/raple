import PageHeader          from '../../components/ui/PageHeader';
import BasicTable          from '../../components/ui/tables/BasicTable';
import BorderedTable       from '../../components/ui/tables/BorderedTable';
import StripedTable        from '../../components/ui/tables/StripedTable';
import HoverableTable      from '../../components/ui/tables/HoverableTable';
import SmallTable          from '../../components/ui/tables/SmallTable';
import HighlightColumnTable from '../../components/ui/tables/HighlightColumnTable';
import ResponsiveTable     from '../../components/ui/tables/ResponsiveTable';
import {
  basicTableData, socialMediaTableData, hoverableTableData,
  smallTableData, responsiveTableData,
} from '../../data/tableData';

export default function TablePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Table" breadcrumb={['Home', 'Components', 'Table']} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BasicTable   data={basicTableData} />
        <BorderedTable data={basicTableData} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StripedTable   data={socialMediaTableData} />
        <HoverableTable data={hoverableTableData} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SmallTable          data={smallTableData} />
        <HighlightColumnTable data={smallTableData} />
      </div>

      <ResponsiveTable data={responsiveTableData} />
    </div>
  );
}
