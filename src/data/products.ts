export interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  description: string;
  featured?: boolean;
}

export const products: Product[] = [
  // Shirts
  { 
    id: 1, 
    name: "Classic White Shirt", 
    category: "shirts", 
    price: "$45", 
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&h=400&fit=crop", 
    description: "Timeless white cotton shirt perfect for any occasion",
    featured: true
  },
  { 
    id: 2, 
    name: "Casual Blue Denim Shirt", 
    category: "shirts", 
    price: "$55", 
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=300&h=400&fit=crop", 
    description: "Comfortable denim shirt for casual outings" 
  },
  { 
    id: 3, 
    name: "Formal Black Shirt", 
    category: "shirts", 
    price: "$65", 
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=300&h=400&fit=crop", 
    description: "Elegant black shirt for formal events" 
  },
  
  // Coats
  { 
    id: 4, 
    name: "Winter Wool Coat", 
    category: "coats", 
    price: "$199", 
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=400&fit=crop", 
    description: "Warm and stylish wool coat for winter" 
  },
  { 
    id: 5, 
    name: "Trench Coat Classic", 
    category: "coats", 
    price: "$149", 
    image: "https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=300&h=400&fit=crop", 
    description: "Timeless trench coat for rainy days" 
  },
  { 
    id: 6, 
    name: "Leather Jacket", 
    category: "coats", 
    price: "$179", 
    image: "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=300&h=400&fit=crop", 
    description: "Edgy leather jacket for a bold look" 
  },
  
  // Lenghas
  { 
    id: 7, 
    name: "Royal Blue Lehenga", 
    category: "lenghas", 
    price: "$299", 
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=300&h=400&fit=crop", 
    description: "Stunning royal blue lehenga with intricate embroidery",
    featured: true
  },
  { 
    id: 8, 
    name: "Pink Wedding Lehenga", 
    category: "lenghas", 
    price: "$449", 
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&h=400&fit=crop", 
    description: "Gorgeous pink lehenga perfect for weddings" 
  },
  { 
    id: 9, 
    name: "Golden Festive Lehenga", 
    category: "lenghas", 
    price: "$399", 
    image: "https://images.unsplash.com/photo-1594736797933-d0411ba2fe65?w=300&h=400&fit=crop", 
    description: "Luxurious golden lehenga for special occasions" 
  },
  
  // Sarees
  { 
    id: 10, 
    name: "Silk Banarasi Saree", 
    category: "sarees", 
    price: "$189", 
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&h=400&fit=crop", 
    description: "Traditional Banarasi silk saree with gold borders",
    featured: true
  },
  { 
    id: 11, 
    name: "Cotton Handloom Saree", 
    category: "sarees", 
    price: "$89", 
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=300&h=400&fit=crop", 
    description: "Comfortable cotton saree for daily wear" 
  },
  { 
    id: 12, 
    name: "Designer Georgette Saree", 
    category: "sarees", 
    price: "$129", 
    image: "https://images.unsplash.com/photo-1594736797933-d0411ba2fe65?w=300&h=400&fit=crop", 
    description: "Elegant georgette saree with modern prints" 
  },
  
  // Pants
  { 
    id: 13, 
    name: "Formal Black Trousers", 
    category: "pants", 
    price: "$59", 
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=300&h=400&fit=crop", 
    description: "Classic black trousers for office wear" 
  },
  { 
    id: 14, 
    name: "Casual Chinos", 
    category: "pants", 
    price: "$49", 
    image: "https://images.unsplash.com/photo-1506629905607-bb075ff38e8a?w=300&h=400&fit=crop", 
    description: "Comfortable chinos for casual occasions" 
  },
  { 
    id: 15, 
    name: "Designer Palazzo Pants", 
    category: "pants", 
    price: "$69", 
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=300&h=400&fit=crop", 
    description: "Flowy palazzo pants for comfort and style" 
  },
  
  // Kids Wear
  { 
    id: 16, 
    name: "Kids Party Dress", 
    category: "kids wear", 
    price: "$39", 
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=300&h=400&fit=crop", 
    description: "Adorable party dress for little princesses" 
  },
  { 
    id: 17, 
    name: "Boys Casual Set", 
    category: "kids wear", 
    price: "$35", 
    image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=300&h=400&fit=crop", 
    description: "Comfortable casual set for active boys" 
  },
  { 
    id: 18, 
    name: "Traditional Kids Wear", 
    category: "kids wear", 
    price: "$45", 
    image: "https://images.unsplash.com/photo-1551277197-6834f496557c?w=300&h=400&fit=crop", 
    description: "Beautiful traditional outfit for festivals" 
  },
  
  // Anarkali Suits
  { 
    id: 19, 
    name: "Elegant Anarkali Suit", 
    category: "anarkali suits", 
    price: "$159", 
    image: "https://images.unsplash.com/photo-1594736797933-d0411ba2fe65?w=300&h=400&fit=crop", 
    description: "Graceful anarkali suit with delicate embroidery",
    featured: true
  },
  { 
    id: 20, 
    name: "Party Wear Anarkali", 
    category: "anarkali suits", 
    price: "$189", 
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&h=400&fit=crop", 
    description: "Stunning anarkali suit perfect for parties" 
  },
  { 
    id: 21, 
    name: "Designer Anarkali Set", 
    category: "anarkali suits", 
    price: "$219", 
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=300&h=400&fit=crop", 
    description: "Designer anarkali with modern cuts and patterns" 
  },
];

export const categories = [
  "all",
  "shirts",
  "coats", 
  "lenghas",
  "sarees",
  "pants",
  "kids wear",
  "anarkali suits"
];

export const getFeaturedProducts = () => products.filter(product => product.featured);

export const getProductsByCategory = (category: string) => 
  category === "all" ? products : products.filter(product => product.category === category);

export const getProductCounts = () => {
  const counts: Record<string, number> = {};
  categories.forEach(category => {
    if (category !== "all") {
      counts[category] = products.filter(product => product.category === category).length;
    }
  });
  return counts;
};