import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Database for "MySQL" simulation
  const mockDb = {
    products: [
      { id: 1, name: "HQ: Avengers Doomsday #1", price: 49.90, category: "HQS", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoYebB1wsG9ice902vs-58wW6pTGDRFqfHMdyZ0C_QLA&s=10" },
      { id: 2, name: "Caneca Doutor Doom", price: 35.00, category: "Canecas", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjj2Nra1bSxk2C5JpXx9P1RStASDmj_sSs0VRDIOBbXA&s" },
      { id: 3, name: "Boné Stark Industries", price: 89.00, category: "Bonés", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmZKMNZO8Hkmtcpkj8O_NUAEmQ2Y0GUwNDusiplc9Zvw&s" },
      { id: 4, name: "Camiseta Wolverine Retro", price: 79.90, category: "Camisetas", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8YKaoaoJGPq5wQh5xWhn9zoXm-qte12SWQdHvxtz-dw&s=10" },
    ],
    metrics: {
      revenue: 125400.50,
      profit: 45200.00,
      growth: 12.5,
      salesData: [
        { name: 'Jan', value: 4000 },
        { name: 'Feb', value: 3000 },
        { name: 'Mar', value: 2000 },
        { name: 'Apr', value: 2780 },
        { name: 'May', value: 1890 },
        { name: 'Jun', value: 2390 },
      ]
    }
  };

  // API Routes
  app.get("/api/products", (req, res) => {
    res.json(mockDb.products);
  });

  app.get("/api/metrics", (req, res) => {
    res.json(mockDb.metrics);
  });

  app.post("/api/checkout", (req, res) => {
    // Simulate Pagar.me / Mercado Pago logic
    const { items, gateway } = req.body;
    console.log(`Processing payment via ${gateway} for items:`, items);
    res.json({ success: true, transactionId: "tx_" + Math.random().toString(36).substr(2, 9) });
  });

  app.post("/api/email/send", (req, res) => {
    const { to, subject, body } = req.body;
    console.log(`Sending email to ${to}: ${subject}`);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
