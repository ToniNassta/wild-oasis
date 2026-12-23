import Filter from "../../ui/Filter";
import SortBy from "../../ui/SortBy";
import TableOperations from "../../ui/TableOperations";

function CabinTableOperations() {
  return (
    <TableOperations>
      <Filter
        filterField="discount"
        options={[
          { value: "all", label: "All" },
          { value: "no-discount", label: "No discount" },
          { value: "with-discount", label: "Discount" },
        ]}
      />
      <SortBy
        options={[
          { value: "name-asc", Label: "Sort by name (A-Z)" },
          { value: "name-desc", Label: "Sort by name (Z-A)" },
          { value: "regularPrice-asc", Label: "Sort by price (low first)" },
          { value: "regularPrice-desc", Label: "Sort by price (high first)" },
          { value: "maxCapacity-asc", Label: "Sort by capacity (low first)" },
          { value: "maxCapacity-desc", Label: "Sort by capacity (high first)" },
        ]}
      />
    </TableOperations>
  );
}

export default CabinTableOperations;
