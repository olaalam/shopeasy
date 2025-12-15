import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import ConfirmDeleteDialog from "@/components/ConfirmDeleteDialog";
import { useGet } from "@/Hooks/useGet";
import { usePost } from "@/Hooks/usePost";   // مهم جداً
import Loader from "@/components/Loader";
import { toast } from "react-toastify";

function RequestsPage() {
  const { data, isLoading, error, refetch } = useGet("/api/requests", {
    auth: true,
  });

  const { postData } = usePost();  // ← هنا الصح

  const [rejectDialog, setRejectDialog] = useState({
    open: false,
    requestId: null,
    requestName: "",
  });

  if (isLoading) return <Loader />;
  if (error)
    return (
      <p className="p-6 text-center text-red-500">
        Failed to load requests: {error.message}
      </p>
    );

  const requests = data || [];

  // ------------------ ACCEPT ------------------
 // ------------------ ACCEPT ------------------
const handleAccept = async (requestId) => {
  console.log("requestId being sent:", requestId)
  try {
    await postData("/api/requests/decision", {
      role: "seller",        // ← هنا الصح
      userid: requestId,
    });

    toast.success("Request accepted successfully!");
    refetch();

  } catch (err) {
    console.log(err);
    toast.error("Failed to accept request");
  }
};

// ------------------ REJECT ------------------
const handleRejectClick = (request) => {
  setRejectDialog({
    open: true,
    requestId: request.userid,
    requestName: request.first_name + " " + request.last_name,
  });
};

const confirmReject = async () => {
  try {
    await postData("/api/requests/decision", {
      role: "buyer",           // ← هنا الصح
      userid: rejectDialog.requestId,
    });

    toast.error("Request rejected");
    refetch();

    setRejectDialog({ open: false, requestId: null, requestName: "" });

  } catch (err) {
    console.log(err);
    toast.error("Failed to reject request");
  }
};

  return (
    <div className="p-6 space-y-6">
      {requests.map((request) => (
        <Card key={request.userid} className="bg-gray-50 shadow-sm">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input
                    value={`${request.first_name} ${request.last_name}`}
                    readOnly
                  />
                </div>

                <div className="space-y-2">
                  <Label>Role</Label>
                  <Input value={request.role || ""} readOnly />
                </div>

                <div className="space-y-2">
                  <Label>Brand Name</Label>
                  <Input value={request.brand_name} readOnly />
                </div>
              </div>

              {/* <div className="space-y-2 flex flex-col">
                <Label>Message</Label>
                <Textarea
                  value={request.message || ""}
                  readOnly
                  className="min-h-[180px]"
                />
              </div> */}
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <Button
                onClick={() => handleAccept(request.userid)}
                className="bg-primary text-white px-8"
              >
                Accept
              </Button>

              <Button
                onClick={() => handleRejectClick(request)}
                variant="secondary"
                className="bg-gray-300 text-gray-800 px-8"
              >
                Reject
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}

      {requests.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No pending requests</p>
        </div>
      )}

      <ConfirmDeleteDialog
        open={rejectDialog.open}
        onClose={() =>
          setRejectDialog({ open: false, requestId: null, requestName: "" })
        }
        onConfirm={confirmReject}
        title="Reject Request"
        message={`Reject request from "${rejectDialog.requestName}"?`}
      />
    </div>
  );
}

export default RequestsPage;
