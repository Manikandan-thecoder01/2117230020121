import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";

const Filters = ({ type, setType }) => {
  return (
    <FormControl fullWidth>
      <InputLabel>Notification Type</InputLabel>

      <Select
        value={type}
        label="Notification Type"
        onChange={(e) => setType(e.target.value)}
      >
        <MenuItem value="">All</MenuItem>

        <MenuItem value="Placement">Placement</MenuItem>

        <MenuItem value="Result">Result</MenuItem>

        <MenuItem value="Event">Event</MenuItem>
      </Select>
    </FormControl>
  );
};

export default Filters;
