import { supabase } from "./supabaseClient";
import { createNotification } from "./notification.service";
import { getUsersByRole } from "./profile.service";

export const createLoan = async (loan, user_id) => {
  const { data, error } = await supabase
    .from("actions")
    .insert({
      action_type: "create",
      entity_type: "loan",
      data: loan,
      created_by: user_id,
    })
    .select()
    .single();

  if (error) throw error;

  const admins = await getUsersByRole("admin");

  await createNotification(admins, {
    title: "Approval needed",
    message: "New loan creation request",
    type: "approval_request",
    reference_id: data.id,
  });

  return data;
};

export const editLoan = async (id, updates, user_id) => {
  const { data, error } = await supabase
    .from("actions")
    .insert({
      action_type: "update",
      entity_type: "loan",
      entity_id: id,
      data: updates,
      created_by: user_id,
    })
    .select()
    .single();

  if (error) throw error;

  const admins = await getUsersByRole("admin");

  await createNotification(admins, {
    title: "Approval needed",
    message: "Loan editing request",
    type: "approval_request",
    reference_id: data.id,
  });

  return data;
};

export const getLoans = async () => {
  const { data, error } = await supabase
    .from("loans")
    .select("*, customers(*)");

  const sortedData = [...(data ?? [])].sort((a, b) =>
    a.customers.name.localeCompare(b.customers.name),
  );

  if (error) throw error;
  return sortedData;
};

export const getLoanById = async (id) => {
  const { data, error } = await supabase
    .from("loans")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
};

export const deleteLoanById = async (id) => {
  const { error: error } = await supabase.from("loans").delete().eq("id", id);
  if (error) throw error;
};

export const deleteLoan = async (id, user_id) => {
  const loan = await getLoanById(id);
  const { data, error } = await supabase
    .from("actions")
    .insert({
      action_type: "delete",
      entity_type: "loan",
      entity_id: id,
      data: loan,
      created_by: user_id,
    })
    .select()
    .single();

  if (error) throw error;

  const admins = await getUsersByRole("admin");

  await createNotification(admins, {
    title: "Approval needed",
    message: "Deleting loan request",
    type: "approval_request",
    reference_id: data.id,
  });

  return data;
};
