import { Table, TableRow, TableBody, TableContainer, LinearProgress } from '@mui/material';

import _ from 'lodash';

import {
  TableHeadCustom,
  TablePaginationCustom,
  TableNoData,
  TableCellCustom,
} from '@app/components/table';
import React from 'react';

// ---------------------------------------------------------------------

export default function PaginatedTable({
  data: records = [],
  head,
  children,
  onToggleSelectAll,
  tableProps,
  loading,
  totalCount,
  isServerSidePaging = true,
  paginationShown = true,
  sx,
}) {
  const {
    selected,
    page: tablePage,
    rowsPerPage,
    orderBy,
    order,
    onChangeRowsPerPage,
    onChangePage,
    onSort,
  } = tableProps;

  const page = tablePage - 1;

  let data = records;
  if (!isServerSidePaging) {
    data = _.orderBy(records, [(item) => item[orderBy]?.toLowerCase()], [order]);
  }

  return (
    <>
      <TableContainer sx={{ position: 'relative', maxHeight: '100%' }}>
        <Table stickyHeader size="small" sx={{ minWidth: 300, ...sx }}>
          <TableHeadCustom
            order={order}
            orderBy={orderBy}
            headLabel={head}
            rowCount={data.length}
            numSelected={selected.length}
            onSort={onSort}
            onSelectAllRows={
              onToggleSelectAll
                ? (checked) => {
                    onToggleSelectAll(
                      checked,
                      data.map((row) => row.id)
                    );
                  }
                : undefined
            }
          />

          <TableBody>
            {loading && (
              <TableRow>
                <TableCellCustom
                  sx={{
                    position: 'sticky',
                    top: 39,
                  }}
                  colSpan={head.length + 1}
                  padding="none"
                >
                  <LinearProgress />
                </TableCellCustom>
              </TableRow>
            )}
            {!isServerSidePaging &&
              data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
                <TableRow hover key={`${row.id}`}>
                  {children(row)}
                </TableRow>
              ))}

            {isServerSidePaging &&
              data.map((row) => (
                <TableRow hover key={`${row.id}`}>
                  {children(row)}
                </TableRow>
              ))}

            {!loading && data.length === 0 && <TableNoData />}
          </TableBody>
        </Table>
      </TableContainer>

      {paginationShown && (
        <TablePaginationCustom
          count={totalCount ?? data.length}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={onChangePage}
          onRowsPerPageChange={onChangeRowsPerPage}
          //
        />
      )}
    </>
  );
}

// ----------------------------------------------------------------------
