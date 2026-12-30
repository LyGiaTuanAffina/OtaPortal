"use client";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import style from "./style";
import AppButton from "../app-button";
import { ReactNode, useCallback, useMemo, useState } from "react";
import AppDropdown from "../app-dropdown";

type AppTableType<T> = {
  fields: { label: string; key: keyof T }[];
  rows: T[];
  from?: number;
  quanity?: number;
  total: number;
  quanityOptions: number[];
  handleClick: (newFrom: number) => void;
  onQuanityChange: (newQuanity: number) => void;
  // Các cột cuối chứa nút thao tác, mỗi cột có tiêu đề riêng
  actions?: { label: string; render: (row: T) => ReactNode }[];
};

const OPTION_COUNT = 5;

const AppTable = <T,>({
  fields,
  rows,
  from = 0,
  quanity = 10,
  total,
  quanityOptions,
  handleClick,
  onQuanityChange,
  actions = [],
}: AppTableType<T>) => {
  const [currentPageOptionIndex, setCurrentPageOptionIndex] = useState(0);

  const pageCount = useMemo(() => {
    const count = Math.ceil(total / quanity);
    return count;
  }, [total, quanity]);

  const options = useMemo(() => {
    const _options = [];
    for (let i = 1; i <= pageCount; i++) {
      _options.push(i);
    }
    return _options;
  }, [pageCount]);

  const isNextButtonDiasable = useMemo(() => {
    return currentPageOptionIndex + OPTION_COUNT >= pageCount;
  }, [currentPageOptionIndex, pageCount]);

  const isPreButtonDiasable = useMemo(() => {
    return currentPageOptionIndex === 0;
  }, [currentPageOptionIndex]);

  const showOptions = useMemo(() => {
    if (!options.length) {
      return [];
    }
    return options.slice(
      currentPageOptionIndex,
      currentPageOptionIndex + OPTION_COUNT,
    );
  }, [options, currentPageOptionIndex]);

  const currentIndex = useMemo(() => {
    return (from + quanity) / quanity;
  }, [from, quanity]);

  const titleValue = useMemo(() => {
    const start = from + 1;
    const last = from + quanity < total ? from + quanity : total;
    return `${start} - ${last} / ${total}`;
  }, [from, quanity, total]);

  const onIndexClick = useCallback(
    (index: number) => {
      const currentFrom = (index - 1) * quanity;
      if (currentFrom !== from) {
        handleClick(currentFrom);
      }
    },
    [handleClick],
  );

  const onPrevClick = useCallback(() => {
    if (!isPreButtonDiasable) {
      setCurrentPageOptionIndex(currentPageOptionIndex - 1);
    }
  }, [isPreButtonDiasable, setCurrentPageOptionIndex, currentPageOptionIndex]);

  const onNextClick = useCallback(() => {
    if (!isNextButtonDiasable) {
      setCurrentPageOptionIndex(currentPageOptionIndex + 1);
    }
  }, [isNextButtonDiasable, setCurrentPageOptionIndex, currentPageOptionIndex]);

  return (
    <Box sx={style.tableContainer}>
      <Table size="small">
        <TableHead>
          <TableRow>
            {fields.map((field, index) => {
              return (
                <TableCell sx={style.tableHeaderCell} key={index}>
                  {field.label}
                </TableCell>
              );
            })}
            {actions.map((action) => (
              <TableCell sx={style.tableHeaderCell} key={action.label}>
                {action.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow key={index}>
              {fields.map((field, index) => {
                return (
                  <TableCell
                    sx={style.tableCell}
                    key={index}
                  >{`${row[field.key] ?? ""}`}</TableCell>
                );
              })}
              {actions.map((action) => (
                <TableCell sx={style.tableCell} key={action.label}>
                  {action.render(row)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Box sx={style.tableFooter}>
        <Box sx={style.relativeContainer}>
          <Box sx={style.title}>hiển thị {titleValue}</Box>
          <Box sx={style.quanityOptions}>
            <Box sx={style.title}>số dòng</Box>
            <AppDropdown
              options={quanityOptions}
              value={quanity}
              onChangeValue={onQuanityChange}
            />
          </Box>
        </Box>
        <Box sx={style.buttonsContainer}>
          <AppButton
            label={"Trước"}
            disabled={isPreButtonDiasable}
            onClick={onPrevClick}
            type="secondary"
          />
          {showOptions.map((option) => {
            return (
              <AppButton
                key={option}
                label={`${option}`}
                type={option === currentIndex ? "primary" : "secondary"}
                onClick={() => {
                  onIndexClick(option);
                }}
              />
            );
          })}
          <AppButton
            label={"Sau"}
            disabled={isNextButtonDiasable}
            onClick={onNextClick}
            type="secondary"
          />
        </Box>
      </Box>
    </Box>
  );
};

export default AppTable;
