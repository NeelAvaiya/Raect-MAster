import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
} from "#/components/ui/card"
import {createFileRoute} from "@tanstack/react-router"

export const Route = createFileRoute("/")({component: Home})

function Home() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white/95 p-8 shadow-2xl shadow-slate-200/70">
        <h1 className="text-4xl font-bold">Welcome to TanStack Start</h1>
        <p className="mt-4 text-lg text-slate-600">
          Edit <code>src/routes/index.tsx</code> to get started.
        </p>
        <Cards />
      </div>
    </div>
  )
}

// add card here with static content to show how to use it

export function Cards() {
  return (
    <div className="mt-10">
      <Card className="overflow-hidden border border-slate-200 bg-white shadow-xl shadow-slate-200/40">
        <CardHeader>
          <div className="space-y-2">
            <CardTitle className="text-2xl">
              Build beautiful UI with ease
            </CardTitle>
            <CardDescription>
              Clean, modern card styling for landing pages, dashboards, and
              component showcases.
            </CardDescription>
          </div>
          <CardAction>
            <button className="rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
              Get started
            </button>
          </CardAction>
        </CardHeader>
        <CardContent className="space-y-4 px-6 pb-6">
          <p className="text-sm text-slate-500">
            Use this layout to highlight a product feature or quick
            call-to-action with extra visual polish.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-[11px] tracking-[0.3em] text-slate-400 uppercase">
                Fast setup
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                Ready in minutes
              </p>
            </div>
            <div className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-[11px] tracking-[0.3em] text-slate-400 uppercase">
                Reusable
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                React-friendly components
              </p>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <span className="text-sm text-slate-500">
            Perfect for showing product details and actions in a compact card.
          </span>
        </CardFooter>
      </Card>
    </div>
  )
}
