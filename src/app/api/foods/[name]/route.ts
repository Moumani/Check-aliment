import { foods } from '@/data'

export async function GET(
    request: Request,
    { params }: { params: { name: string } }
) {
    const index = foods.findIndex((food) => 
        food.name.toLowerCase().replace(/ /g, "-") === params.name
    );
    
    if (index !== -1) {
        return new Response(JSON.stringify(foods[index]), { 
            headers: { 'Content-Type': 'application/json' },
            status: 200 
        });
    } else {            
        return new Response(JSON.stringify({ error: "Food not found." }), {
            headers: { "Content-type": "application/json" },
            status: 404
        });
    }   
}

// Vous pouvez aussi ajouter d'autres méthodes HTTP comme POST, PUT, DELETE si nécessaire
// export async function POST(request: Request) { ... }
// export async function PUT(request: Request) { ... }
// export async function DELETE(request: Request) { ... }