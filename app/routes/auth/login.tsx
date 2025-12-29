import { Button } from "~/components/base/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "~/components/base/card";
import { Input } from "~/components/base/input";
import { Label } from "~/components/base/label";

export default function Login() {
    return (
        <div className="flex h-full items-center justify-center p-4 relative z-50">
            <Card className="w-full max-w-sm bg-background opacity-100">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-semibold tracking-tight">登录账户</CardTitle>
                    <CardDescription className="text-muted-foreground">输入您的邮箱和密码以登录</CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">邮箱</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="name@example.com"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password">密码</Label>
                                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    忘记密码？
                                </a>
                            </div>
                            <Input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                        <Button type="submit" size="lg" className="w-full">
                            登录
                        </Button>
                    </form>
                </CardContent>
                <CardFooter className="flex flex-col space-y-4">
                    <div className="relative w-full">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-card px-2 text-muted-foreground">或</span>
                        </div>
                    </div>
                    <div className="text-center text-sm text-muted-foreground">
                        还没有账户？{" "}
                        <a href="#" className="text-foreground hover:underline font-medium">
                            立即注册
                        </a>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}