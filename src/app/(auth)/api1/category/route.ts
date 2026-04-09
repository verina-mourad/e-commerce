export async function POST(request: Request) {
    const data = {
        id: '',
        name: '',
        slug: ""
    }

    return Response.json(data);
}