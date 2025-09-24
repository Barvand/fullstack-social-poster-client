import UpdateForm from "./UpdateForm";

function Update({ open, user }: any) {
  return (
    <div className="absolute w-full h-full top-0 right-0 bg-black/80">
      <UpdateForm open={open} user={user} />
    </div>
  );
}

export default Update;
