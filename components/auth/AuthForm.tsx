import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

type AuthFormProps = {
    type: "login" | "signup";
}

export default function AuthForm({ type }: AuthFormProps) {
    const fields =
        type === "login"
            ? [
                // login fields
                {
                    label: "Email",
                    placeholder: "Enter your email",
                    type: "email"
                },
                {
                    label: "Password",
                    placeholder: "Enter your password",
                    type: "password"
                }
            ]
            : [
                // signup fields
                {
                    label: "Username",
                    placeholder: "Enter your username",
                    type: "text"
                },
                {
                    label: "Email",
                    placeholder: "Enter your email",
                    type: "email"
                },
                {
                    label: "Password",
                    placeholder: "Enter your password",
                    type: "password"
                },
                {
                    label: "Confirm Password",
                    placeholder: "Re-enter your password",
                    type: "password"
                }
            ];
    return (
        <div className="w-full max-w-md">
            <h1 className="mb-8 text-center text-2xl font-bold">
                Placement Companion
            </h1>
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="text-center text-2xl font-bold">
                        {type === "login" ? "Welcome back" : "Create a new account"}
                    </CardTitle>
                    <CardDescription className="text-center">
                        {type === "login" ? "Sign in to continue your placement journey." : "Create your account to start tracking your placements."}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {fields.map((field) => (
                        <div key={field.label} className="mb-4">
                            <Label htmlFor={field.label} className="mb-2 block">
                                {field.label}
                            </Label>
                            <Input
                                id={field.label}
                                placeholder={field.placeholder}
                                type={field.type}
                            />
                        </div>
                    ))}
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                    <Button type="submit" className="w-full">
                        {type === "login" ? "Sign In" : "Create Account"}
                    </Button>
                    <p className="mt-4 text-center text-sm text-muted-foreground">
                        {type === "login" ? (
                            <>
                                Don't have an account?{" "}
                                <Link href="/signup" className="font-medium text-primary hover:underline">
                                    Sign up
                                </Link>
                            </>
                        ) : (
                            <>
                                Already have an account?{" "}
                                <Link href="/login" className="font-medium text-primary hover:underline">
                                    Sign in
                                </Link>
                            </>
                        )}
                    </p>
                </CardFooter>
            </Card>

        </div>
    );
}
