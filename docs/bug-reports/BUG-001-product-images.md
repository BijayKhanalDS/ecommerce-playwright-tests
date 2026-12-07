# BUG-001: All products show the same image for problem_user

| Field | Value |
| --- | --- |
| Severity | Medium (wrong product information shown to the customer) |
| Priority | High |
| Component | Product list |
| Environment | https://www.saucedemo.com, Chromium, Firefox and WebKit |
| Automated test | `tests/ui/known-defects.spec.ts` (BUG-001) |
| Status | Open (known defect in the practice shop) |

## Steps to reproduce

1. Open https://www.saucedemo.com.
2. Log in as `problem_user` with the published practice password.
3. Look at the product images on the product list.

## Expected result

Each of the six products shows its own product photo.

## Actual result

All six products show the same image.

## Evidence

The automated test collects the `src` attribute of every product image and finds fewer unique sources than products.

## Notes

`standard_user` sees the correct images, so the defect depends on the account, not the browser.
