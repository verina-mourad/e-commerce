import { Card, CardContent, CardHeader } from "@src/components/ui/card"
import { Skeleton } from "@src/components/ui/skeleton"

export function Homeloading() {
  return <>
  {Array.from({length:6}).map((el,i)=>{
    return     <Card key={i} className="w-full max-w-xs">
      <CardContent>
        <Skeleton className="aspect-video w-full" />
      </CardContent>
      <CardHeader>
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
      </CardHeader>
    </Card>
  })}
  </>
}
