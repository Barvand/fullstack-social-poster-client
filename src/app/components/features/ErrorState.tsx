function ErrorState() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-2xl items-center justify-center p-8 text-center">
      <div>
        <h2 className="text-xl font-semibold">Couldn’t load this profile</h2>
        <p className="mt-1 text-neutral-600">
          Please refresh the page or try again later.
        </p>
      </div>
    </div>
  );
}

export default ErrorState;
