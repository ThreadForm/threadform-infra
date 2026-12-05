const catalog = db.getSiblingDB("ecomm_catalog");

const sampleProducts = [
    {
      name: "Everyday Linen Shirt",
      category: "Tops",
      price: 68,
      currency: "USD",
      imageUrl:
        "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85",
      description: "Relaxed-fit linen with an easy, breathable feel.",
      sizes: ["XS", "S", "M", "L", "XL"],
      stockQuantity: 24,
    },
    {
      name: "The Weekend Trench",
      category: "Outerwear",
      price: 148,
      currency: "USD",
      imageUrl:
        "https://images.unsplash.com/photo-1548624149-f3e0a4a8f4b4?auto=format&fit=crop&w=900&q=85",
      description: "A lightweight layer for in-between weather.",
      sizes: ["S", "M", "L", "XL"],
      stockQuantity: 12,
    },
    {
      name: "Studio Straight Jean",
      category: "Denim",
      price: 96,
      currency: "USD",
      imageUrl:
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=85",
      description: "A clean, straight leg in soft, structured denim.",
      sizes: ["26", "27", "28", "29", "30", "31"],
      stockQuantity: 18,
    },
    {
      name: "Ribbed Everyday Tank",
      category: "Tops",
      price: 42,
      currency: "USD",
      imageUrl:
        "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=85",
      description: "A soft stretch layer made for repeat wear.",
      sizes: ["XS", "S", "M", "L"],
      stockQuantity: 31,
    },
    {
      name: "Soft Structure Blazer",
      category: "Outerwear",
      price: 172,
      currency: "USD",
      imageUrl:
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85",
      description: "An easy, unlined blazer with a considered shape.",
      sizes: ["XS", "S", "M", "L", "XL"],
      stockQuantity: 9,
    },
    {
      name: "Cotton Poplin Dress",
      category: "Dresses",
      price: 118,
      currency: "USD",
      imageUrl:
        "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=85",
      description: "Crisp cotton and a relaxed silhouette for all day.",
      sizes: ["XS", "S", "M", "L"],
      stockQuantity: 15,
    },
    {
      name: "Cloud Cotton Tee",
      category: "Tops",
      price: 38,
      currency: "USD",
      imageUrl:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
      description: "A soft cotton staple with an easy everyday fit.",
      sizes: ["XS", "S", "M", "L", "XL"],
      stockQuantity: 40,
    },
    {
      name: "Easy Wide-Leg Trouser",
      category: "Bottoms",
      price: 112,
      currency: "USD",
      imageUrl:
        "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85",
      description: "A fluid, full-length trouser with a comfortable rise.",
      sizes: ["XS", "S", "M", "L", "XL"],
      stockQuantity: 16,
    },
    {
      name: "Soft Knit Cardigan",
      category: "Knitwear",
      price: 124,
      currency: "USD",
      imageUrl:
        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85",
      description: "A lightweight layer with a relaxed, cozy feel.",
      sizes: ["XS", "S", "M", "L"],
      stockQuantity: 11,
    },
    {
      name: "Cropped Utility Jacket",
      category: "Outerwear",
      price: 138,
      currency: "USD",
      imageUrl:
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85",
      description: "A practical cotton layer with a clean cropped shape.",
      sizes: ["S", "M", "L", "XL"],
      stockQuantity: 8,
    },
    {
      name: "Weekend Midi Dress",
      category: "Dresses",
      price: 128,
      currency: "USD",
      imageUrl:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85",
      description: "A breezy, easy-to-style dress for days out and in.",
      sizes: ["XS", "S", "M", "L"],
      stockQuantity: 13,
    },
    {
      name: "Everyday Relaxed Hoodie",
      category: "Knitwear",
      price: 88,
      currency: "USD",
      imageUrl:
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",
      description: "A soft, midweight layer for slower days.",
      sizes: ["S", "M", "L", "XL"],
      stockQuantity: 22,
    },
  ];

sampleProducts.forEach((product) => {
  catalog.products.updateOne(
    { name: product.name },
    { $setOnInsert: product },
    { upsert: true },
  );
});
