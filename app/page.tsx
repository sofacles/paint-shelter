import clientPromise from '@/lib/dbAccess'
import type { PaintType } from '@/lib/types';
import { ImageTile } from '@/app/client/ImageTile';
import { PaintSPA } from "@/app/client/ViewPaintSPA"
import ServerNavBar from "@/app/server/NavBar";

//Every SSR page route replaces the contents of  server-side-some-id with a client side SPA.  The nav bar is rendered by both the SSR 
//component and the SPA.  I might not make a server side view for every route. 

export default async function Home() {


  const client = await clientPromise
  const db = client.db('paints')
  const allPaintChips = await db.collection<PaintType>('paintCans').find({}).toArray()
  const allPaints: Array<PaintType> = allPaintChips.map((p) => {
    return {
      _id: p._id.toString(),
      emailConfirmed: p.emailConfirmed,
      emailRef: p.emailRef.toString(),
      rgb: p.rgb,
      name: p.name,
      imageName: p.imageName,
      brand: p.brand,
      quantity: p.quantity,
      sheen: p.sheen,
      zipCode: p.zipCode,
      postedOn: p.postedOn
    };
  });


  let theTiles = allPaints?.map((chip: PaintType) => {
    return <ImageTile key={chip._id.toString()} paintUnit={chip} />;
  });

  return (
    <div>

      <div id="server-side-view-paints" >
        <ServerNavBar />
        <form>
          <h2 className="block md:hidden mt-4">
            Show me opened paints that people want to get rid of
          </h2>
          <div className="items-baseline flex mt-4 max-h-[3rem]">
            <span className="hidden md:inline  mr-2 md:mr-1">
              Show me opened paints that people want to get rid of
            </span>
            <label htmlFor="milesFrom" className="mr-2  ">
              within
            </label>
            <input
              className="mr-2 w-[80px] rounded-md h-6"
              type="text"
              defaultValue="20"
            />

            <label htmlFor="milesFrom" className="mr-2">
              miles of
            </label>
            <input
              type="text"
              className="mr-2 w-[80px]  rounded-md h-6"
              defaultValue="98122"
            />
            <input
              className="bg-emerald-100 flex py-0 h-6 border-spacing-1 hover:bg-emerald-300 hover:shadow-md border-emerald-800 p-2 rounded-md"
              type="submit"
              value="OK"
            />
          </div>

        </form>
        <div className="flex justify-around flex-wrap">{theTiles}</div>
      </div>
      <PaintSPA initialPaints={allPaints} />
    </div>)
}