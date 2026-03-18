import { Suspense } from 'react'
import { createLazyFileRoute } from '@tanstack/react-router'
import { Spin } from '@/components/spin'
import { Main } from '@/components/layout/main'


export const Route = createLazyFileRoute('/_authenticated/dashboard')({
  component: RouteComponent,
})


function RouteComponent() {
  return (
    <>
      <Main fixed>
        <Suspense fallback={<Spin />}>
        </Suspense>
      </Main>

    </>);
}
