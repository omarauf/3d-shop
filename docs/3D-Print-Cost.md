## 1. Task
> The system should calculate the **Total Cost per Print** and the **Break-even Point**. 
> 
> **Inputs required:**
> * **Initial Costs:** Hardware price, assembly time, and peripheral tools.
> * **Runtime Costs:** Filament price per kg, electricity rate (kWh), printer power consumption (Watts), and failure rate percentage.
> * **Maintenance:** Estimated nozzle/part replacement cost per 100 hours.
> 
> **Outputs required:** > * Cost per specific model (based on weight and print time).
> * Minimum units to sell at $[X]$ price to recover initial investment.
> * Visual chart showing the intersection of Total Cost and Revenue."

---

## 2. The Formulas

### A. Total Item Cost ($C_{item}$)
To get an accurate price, don't just look at plastic. Use this formula:

$$C_{item} = \left( C_{fil} + C_{elec} + C_{maint} \right) \times (1 + F)$$

Where:
* **Filament Cost ($C_{fil}$):** $(\text{Model Weight in grams} / 1000) \times \text{Price per kg}$
* **Electricity Cost ($C_{elec}$):** $(\text{Printer Watts} / 1000) \times \text{Print Hours} \times \text{Rate per kWh}$
* **Maintenance/Wear ($C_{maint}$):** $(\text{Printer Purchase Price} / \text{Expected Life Hours}) \times \text{Print Hours}$
* **Failure Rate ($F$):** A buffer (e.g., 0.10 for 10%) to account for spaghetti prints and supports.

### B. The Profit Point (Break-even)
This tells you how many items you need to sell to pay off your printer.

$$\text{Break-even Units} = \frac{\text{Initial Investment}}{\text{Sale Price per Item} - C_{item}}$$

---

## 3. Recommended Finance Page Structure
Since you are looking to build this, here is a logical layout for the UI:

### Part 1: Initial Investment (CAPEX)
* **Printer Cost:** The sticker price of the machine.
* **Upgrades:** New beds, enclosures, or hardened nozzles.
* **Tooling:** Clippers, scrapers, and filament dryers.

### Part 2: Operating Constants (OPEX)
* **Electricity Rate:** Local cost per kWh.
* **Average Power Draw:** Most printers pull ~100W–300W while running.
* **Labor Rate:** (Optional) What is your time worth per hour of setup?

### Part 3: The "Per Print" Calculator
* **Slicer Data:** Input the grams of filament and the estimated time from your slicer (e.g., Cura or Bambu Studio).
* **Markup:** A percentage to cover "business overhead" (e.g., 50% profit margin).

---

## Pro-Tip for Accuracy
Don't forget to include the **weight of the supports**. If your slicer says the model is 50g but you use 20g of supports, your filament cost is actually for 70g. Always use the "Total Flitament Used" value from your slicer's post-processing preview. 