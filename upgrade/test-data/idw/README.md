# Synthetic IDW training dataset (Niger Delta University area)

**Training data only — not field observations.** These nine records are fabricated to exercise NDWQ's exploratory IDW workflow. They are not measurements from Niger Delta University, not a groundwater-quality survey, and must not be cited or used for environmental conclusions.

## Files

- `ndu-campus-synthetic-idw.csv`: nine sample records with WGS84 decimal-degree coordinates and example TDS, EC, nitrate, iron and chloride concentrations.

## Using the example in NDWQ

The IDW workspace includes **Load synthetic training example**. This loads the nine records into the workspace's in-memory calculation input only; it does not create sample-register records, write to IndexedDB, add backup content or enqueue sync operations.

1. Open **IDW**.
2. Select **Load synthetic training example**. A visible warning identifies the dataset as synthetic.
3. Select **Total dissolved solids (mg/L)**.
4. Use the demonstration settings:
   - IDW power: **2**
   - Maximum neighbours: **8**
   - Maximum distance: **5000 m**
   - Grid rows: **20**
   - Grid columns: **20**
5. Generate the grid and export the output CSV if required.
6. Select **Use my saved samples** to return to the actual sample register dataset.

The nine points lie in one UTM zone (zone 32N, EPSG:32632) and form a 3 × 3 rectangular sample layout. Cells outside the convex hull remain masked. The example is never silently added to the user's saved samples.

## Interpretation cautions

- The CSV's coordinates and chemistry are synthetic. They are designed for software testing, not to represent the real campus boundary or aquifer conditions.
- IDW is an exploratory interpolation of the selected measured parameter only. It is **not** a groundwater-potential or vulnerability prediction.
- IDW does not estimate uncertainty. Review sample spacing, outliers, analytical quality, projection and search radius before interpreting any real dataset.
- Do not mix these training records with independent field observations in research outputs.
