# Bizagi — Book Purchase Process

`book-purchase-process.bpmn` is a BPMN 2.0 process model of buying a book from
Eman Bookstore (مكتبة الإيمان), with two lanes: **Customer** and **Eman Bookstore System**.

Flow: Start → Browse / Search Books → View Book Details → Add Book to Cart →
Checkout (shipping details) → Payment Method? → Pay Online (Stripe) **or**
Confirm Cash on Delivery → Create Order (check stock) → Order Confirmed → End.

## How to open it in Bizagi Modeler (for the screenshot)

1. Open **Bizagi Modeler** on your computer.
2. Choose **Open** / **Import** and select `book-purchase-process.bpmn`
   (download it from GitHub: `docs/bizagi/book-purchase-process.bpmn`).
   Bizagi Modeler imports standard BPMN 2.0 (`.bpmn`) files.
3. The process opens with the Customer and System lanes and the payment gateway.
4. Zoom to fit the whole process, then take your screenshot.
5. Optional: **File → Save As** to save it as a Bizagi `.bpm` file if your
   submission asks for the native Bizagi format.
