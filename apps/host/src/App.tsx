import { lazy, Suspense } from "react";


const RemoteApp = lazy(() =>
  import("remote/App").catch(err => {
    console.error("Failed to load remote App", err);
    // возвращаем пустой компонент вместо падения
    return { default: () => <div>Failed to load remote App</div> };
  })
);
export const App = () => {
	// console.log(RemoteApp)
	return (
		<div className="">
			<Suspense fallback={<div>Loading Remote Catalog...</div>}>
				<RemoteApp />
			</Suspense>
		</div>
	);
};
