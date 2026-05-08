"use client";

import { Search } from "@mui/icons-material";
import { InputAdornment, Stack, TextField } from "@mui/material";

interface Props {
  search: string;
  onSearchChange: (value: string) => void;
}

export function TimelineFilters({ search, onSearchChange }: Props) {
  return (
    <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
      <TextField
        fullWidth
        size="small"
        label="Search commits"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search by subject, author, file, hash"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search fontSize="small" />
            </InputAdornment>
          )
        }}
      />
    </Stack>
  );
}