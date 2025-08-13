import { foods } from "@/data";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    const requestParams = request.nextUrl.searchParams;
    const query = requestParams.get('recherche');

    const filteredFood = query
        ? foods.filter((food) => food.name.toLowerCase().includes(query.toLowerCase()))
        : foods;

    return new Response(JSON.stringify(filteredFood), {
        headers: {
            "Content-Type": "application/json",
        },
    });
}
