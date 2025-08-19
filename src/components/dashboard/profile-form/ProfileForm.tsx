"use client";

import { profileFormSchema } from "@/schemas/profile-form.schema";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { PROFILE_FORM as profile } from "@/utils/constant";
import { ProfileFormID } from "@/types/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const ProfileForm = () => {
  const form = useForm<z.infer<typeof profileFormSchema>>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      permanentAddress: "",
      temporaryAddress: "",
    },
  });

  const onSubmit = (values: z.infer<typeof profileFormSchema>) => {
    console.log("Submitted values: ", values);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="mt-4 p-4 space-y-8"
      >
        <section className="grid grid-cols-2 gap-8">
          {profile &&
            profile.length > 0 &&
            profile.map((p) => (
              <FormField
                key={p.id}
                control={form.control}
                name={p.id as ProfileFormID}
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>{p.label}</FormLabel>

                    <FormControl>
                      <Input
                        placeholder={`Enter ${p.label}...`}
                        className="dark:bg-slate-200 dark:text-slate-800 dark:[box-shadow:0_0_0.5vw_inset] dark:focus:[box-shadow:none] ring ring-purple-600 dark:ring-0"
                        {...field}
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
        </section>

        <Button
          type="submit"
          className="dark:bg-slate-800 bg-purple-600 text-white flex justify-self-end cursor-pointer dark:hover:brightness-125 hover:bg-purple-800"
        >
          Submit
        </Button>
      </form>
    </Form>
  );
};

export default ProfileForm;
