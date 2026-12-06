# Loan EMI Calculator

A responsive loan EMI calculator built with React and TypeScript.
Calculate monthly loan payments, understand total interest costs, and
explore a month-by-month repayment schedule.

## Live Demo

[View the deployed Loan EMI
Calculator](https://your-deployed-url.example.com)

## Features

-   Enter the principal amount using a number input or range slider.
-   Adjust the annual interest rate.
-   Select the loan duration in months.
-   Validate inputs before calculating results.
-   View the estimated monthly EMI.
-   See the principal amount, total interest, and total repayment.
-   Explore a month-by-month repayment schedule.
-   Use the calculator on different screen sizes.

## Tech Stack

-   React
-   TypeScript
-   Vite
-   Tailwind CSS
-   Lucide React

## Getting Started

### Prerequisites

-   Node.js
-   npm

### Installation

1.  Clone the repository:

    ``` bash
    git clone YOUR_REPOSITORY_URL
    ```

2.  Navigate to the project directory:

    ``` bash
    cd loan-emi-calculator
    ```

3.  Install dependencies:

    ``` bash
    npm install
    ```

4.  Start the development server:

    ``` bash
    npm run dev
    ```

5.  Open the local URL shown in your terminal.

## Input Validation

  Input                    Minimum      Maximum
  ---------------------- --------- ------------
  Principal amount          ₹1,000    ₹10 crore
  Annual interest rate          0%          50%
  Loan duration            1 month   360 months

The calculator performs calculations only when all three inputs are
valid.

## EMI Formula

The calculator uses the standard reducing-balance EMI formula:

\[ EMI = `\frac{P \times r \times (1+r)^n}{(1+r)^n-1}`{=tex} \]

Where:

-   **P** is the principal loan amount.
-   **r** is the monthly interest rate (annual interest rate divided by
    12 and 100).
-   **n** is the total number of monthly installments.

For a 0% interest rate, the EMI is calculated by dividing the principal
amount by the loan duration.

## Repayment Schedule

The repayment schedule uses the reducing-balance method. Each monthly
payment is divided into:

-   **Principal:** The portion that reduces the outstanding loan
    balance.
-   **Interest:** The interest charged on the remaining balance.
-   **Remaining balance:** The loan amount left after each payment.

The final payment may differ slightly due to rounding.

## Notes

-   Results are estimates for informational purposes.
-   Actual repayments may vary depending on lender policies, processing
    fees, additional charges, and rounding methods.
-   This calculator does not connect to any bank or financial
    institution.

## License

This project is available for learning and demonstration purposes.
