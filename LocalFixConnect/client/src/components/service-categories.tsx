import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { 
  Zap, 
  Wrench, 
  Hammer, 
  PaintBucket, 
  Leaf, 
  Settings, 
  Sparkles,
  Wind
} from "lucide-react";

const categories = [
  {
    name: "Electrical",
    value: "electrical",
    icon: Zap,
    description: "Wiring, repairs, installations",
    color: "bg-yellow-100 text-yellow-600"
  },
  {
    name: "Plumbing",
    value: "plumbing", 
    icon: Wrench,
    description: "Pipes, fixtures, leaks",
    color: "bg-blue-100 text-blue-600"
  },
  {
    name: "Carpentry",
    value: "carpentry",
    icon: Hammer,
    description: "Custom builds, repairs",
    color: "bg-amber-100 text-amber-600"
  },
  {
    name: "Painting",
    value: "painting",
    icon: PaintBucket,
    description: "Interior, exterior",
    color: "bg-purple-100 text-purple-600"
  },
  {
    name: "Landscaping",
    value: "landscaping",
    icon: Leaf,
    description: "Gardens, lawn care",
    color: "bg-green-100 text-green-600"
  },
  {
    name: "Handyman",
    value: "handyman",
    icon: Settings,
    description: "General repairs",
    color: "bg-gray-100 text-gray-600"
  },
  {
    name: "Cleaning",
    value: "cleaning",
    icon: Sparkles,
    description: "Home, office cleaning",
    color: "bg-pink-100 text-pink-600"
  },
  {
    name: "HVAC",
    value: "hvac",
    icon: Wind,
    description: "Heating, cooling",
    color: "bg-cyan-100 text-cyan-600"
  }
];

interface ServiceCategoriesProps {
  showTitle?: boolean;
  maxItems?: number;
}

export default function ServiceCategories({ showTitle = true, maxItems }: ServiceCategoriesProps) {
  const displayCategories = maxItems ? categories.slice(0, maxItems) : categories;

  return (
    <section className="py-8">
      {showTitle && (
        <div className="text-center mb-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-neutral-dark mb-4">
            Browse by Category
          </h2>
          <p className="text-lg text-neutral-medium">
            Find the right professional for any job
          </p>
        </div>
      )}
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
        {displayCategories.map((category, index) => {
          const Icon = category.icon;
          return (
            <Link key={category.value} href={`/services?category=${category.value}`}>
              <Card 
                className="hover:shadow-md transition-all duration-200 cursor-pointer group border-gray-200 hover:border-primary/20" 
                data-testid={`card-category-${category.value}`}
              >
                <CardContent className="p-4 lg:p-6 text-center">
                  <div className={`w-12 h-12 lg:w-16 lg:h-16 rounded-full flex items-center justify-center mx-auto mb-3 lg:mb-4 transition-colors group-hover:scale-110 ${category.color}`}>
                    <Icon className="text-xl lg:text-2xl" size={24} />
                  </div>
                  <h3 className="font-semibold text-neutral-dark mb-1 lg:mb-2 text-sm lg:text-base">
                    {category.name}
                  </h3>
                  <p className="text-xs lg:text-sm text-neutral-medium leading-tight">
                    {category.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
      
      {maxItems && categories.length > maxItems && (
        <div className="text-center mt-8">
          <Link href="/services">
            <button 
              className="btn-primary px-6 py-3 rounded-lg text-sm font-semibold transition-colors hover:bg-primary-dark"
              data-testid="button-view-all-categories"
            >
              View All Categories
            </button>
          </Link>
        </div>
      )}
    </section>
  );
}
