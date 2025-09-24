export default function CommentForm({
  onSubmit,
  currentUser,
  borderColor,
  form,
  setForm,
  mutation,
  error,
  success,
}: any) {
  return (
    <form onSubmit={onSubmit} className="container space-y-3">
      <h2>{`Would you like to comment, ${currentUser?.name ?? ""}?`}</h2>
      <input
        type="text"
        placeholder="description"
        value={form.description}
        onChange={(e) =>
          setForm((f: any) => ({ ...f, description: e.target.value }))
        }
        className={`mb-2 border-b ${borderColor} p-2 w-full`}
        required
      />
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={mutation.isPending}
          className="rounded bg-black px-4 py-2 text-white disabled:opacity-60"
        >
          {mutation.isPending ? "Submitting..." : "Share"}
        </button>
        {error && <p className="text-sm text-red-600">{error}</p>}
        {success && <p className="text-sm text-green-600">{success}</p>}
      </div>
    </form>
  );
}
