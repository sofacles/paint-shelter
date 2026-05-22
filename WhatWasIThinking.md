Some things I learned while porting this project over:

In page.tsx, I want to render SEO-ready html but then have that html be replaced by my React SPA, so I go


```
return (
    <div className="flex justify-around flex-wrap"> {theTiles}
      <PaintSPA initialPaints={allPaints} />
    </div>)

```

`theTiles` are creating on the server after the paints are fetched from the DB.
PaintSPA has a 'use client' directive, but that doesn't mean it doesn't get run on the server!  BrowserRouter uses `document.something()` under the hood, so when Nextjs renders BrowserRouter on the server side, there is no document defined, so you see an error.

Much like you have to in any other technology, like a `tansstack start` project with a SSR component for SEO and a SPA component for... the SPA, or a `.net core` app that has the server version of your component in a cshtml file and you add a client side app to the project for your SPA, you have to manage the showing and hiding of the server rendered and client rendered stuff.


 Tailwind note: if you have two class names that have the same specificity, like hidden and md:block, you might think it matters what order you put these things into your className string.  No.  What matters is what order they appear in the css itself!

## Why I don't render links in the server nav bar
 When I replace the server nav bar with the client navbar, the nav renders in a style that doesn't respect md: and sm: styles in the first render.  Apparently any style in a @media only gets applied after the first paint.  So, I could maybe useRef on some DOM element and set a state variable to that to know which version of two navBars to render...
 But that seems to go against how Tailwind and react generally work.  I should really try tor a responsive design.
I gave up and just let the client side render it. For some reason I don't see the flash of non md: content when I cut the <ul> of links out of the server side nav bar.

Before I try to get image uploading working, I'm going to get the admin page working and deploy this thing to Vercel.

4/21.. that worked OK, but I think I want to try doing as much of this stuff as I can with SSR components, not that I understand that if you switch components, say in a tabbed view or something, React is still using the virtual DOM when it replaces the content of the page area that shows the tab content.  If it hasn't changed, there will be no flash of emptiness for the user.  Let me test that out with two SSR components: ViewPaints and GiveAwayPaint.

5/22
It's pretty awkward to store emailConfirmed on both the paint and personWithEmail. I think I was originally thinking that I would look and see if we had the donor's email already before creating a new PWE, but I think that's a mistake.  What if somebody just adds a new paint and puts in somebody else's email?  Then I'll consider that paint to have a known-good email, but really the old donor with that email address will have no idea that they have "posted" another paint.

Same thing with messages.  I am storing emailConfirmed on both the message object and the PWE. 

Change plan: add email and emailConfirmed to message document.    When somebody sends a message about paint, we'll confirm the email address on yd9e8that message and that message alone.

Then think about updating paints later.